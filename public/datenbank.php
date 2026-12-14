<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

function antwort(int $status, string $meldung): void
{
    http_response_code($status);
    echo json_encode(
        ['meldung' => $meldung],
        JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR
    );
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    antwort(405, 'Bitte sende die Anfrage über das Formular ab.');
}

function formularwert(string $feld): string
{
    $wert = $_POST[$feld] ?? '';
    return is_string($wert) ? trim($wert) : '';
}

$name = formularwert('name');
$email = formularwert('email');
$betrag = formularwert('amount');
$zahlungsmethode = formularwert('payment');

if ($name === '' || preg_match("/^.{1,200}$/uD", $name) !== 1) {
    antwort(400, 'Bitte gib einen gültigen Namen ein.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    antwort(400, 'Bitte gib eine gültige E-Mail-Adresse ein.');
}

if (!in_array($zahlungsmethode, ['TWINT', 'Kreditkarte'], true)) {
    antwort(400, 'Bitte wähle TWINT oder Kreditkarte aus.');
}

if (formularwert('privacy') !== '1') {
    antwort(400, 'Bitte bestätige, dass deine Angaben gespeichert werden dürfen.');
}

// Beträge als ganze Rappen speichern. 20.50 CHF ergeben 2050 Rappen.
$betrag = str_replace(',', '.', $betrag);
if (!preg_match('/\A([0-9]{1,7})(?:\.([0-9]{1,2}))?\z/', $betrag, $teile)) {
    antwort(400, 'Bitte gib einen CHF-Betrag mit höchstens zwei Dezimalstellen ein.');
}

$rappen = (int) $teile[1] * 100
    + (int) str_pad($teile[2] ?? '', 2, '0', STR_PAD_RIGHT);

if ($rappen < 1) {
    antwort(400, 'Der Spendenbetrag muss mindestens CHF 0.01 sein.');
}

try {
    $datenbank = new PDO(
        'sqlite:' . dirname(__DIR__) . '/daten/sponsoring.db',
        null,
        null,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $datenbank->exec(
        'CREATE TABLE IF NOT EXISTS spendenanfragen (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            betrag_rappen INTEGER NOT NULL CHECK (betrag_rappen > 0),
            zahlungsmethode TEXT NOT NULL,
            erstellt_am TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )'
    );

    $anfrage = $datenbank->prepare(
        'INSERT INTO spendenanfragen (name, email, betrag_rappen, zahlungsmethode)
         VALUES (:name, :email, :betrag, :zahlungsmethode)'
    );

    $anfrage->bindValue(':name', $name);
    $anfrage->bindValue(':email', $email);
    $anfrage->bindValue(':betrag', $rappen, PDO::PARAM_INT);
    $anfrage->bindValue(':zahlungsmethode', $zahlungsmethode);
    $anfrage->execute();
} catch (Throwable $fehler) {
    error_log($fehler->getMessage());
    antwort(500, 'Die Anfrage konnte nicht gespeichert werden.');
}

antwort(201, 'Danke! Deine Spendenanfrage wurde gespeichert.');
