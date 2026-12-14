# Volleyball-Sponsoring – Modul 307

Im entpackten Projektordner mit PHP 8 und aktiviertem PDO_SQLite starten.

```sh
php -S localhost:8000 -t public
```

Im Browser http://localhost:8000 öffnen. Nur den Ordner public als Webroot verwenden, damit die Datenbank ausserhalb des öffentlich erreichbaren Bereichs bleibt.

Das Formular übermittelt Betrag, Name, E-Mail, Zahlungswunsch und Einwilligung an datenbank.php. PHP prüft die Eingaben und speichert gültige Anfragen in daten/sponsoring.db. Der Ordner und die Datei müssen beschreibbar sein. Die Tabelle spendenanfragen entsteht beim ersten gültigen Eintrag. Ohne JavaScript erscheint die JSON-Antwort direkt im Browser.

Zum Prüfen eine Testanfrage mit 20.50 CHF absenden und in SQLite auslesen.

```sql
SELECT * FROM spendenanfragen ORDER BY id DESC;
```

In betrag_rappen sollte 2050 stehen. Die Anwendung führt keine Zahlungen aus und verschickt keine E-Mails.
