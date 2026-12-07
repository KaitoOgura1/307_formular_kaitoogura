
const formular = document.getElementById("spendenFormular");

formular.addEventListener("submit", function(event) {

    event.preventDefault();

    // Formularwerte auslesen

    const vorname =
        document.getElementById("vorname").value;

    const nachname =
        document.getElementById("nachname").value;

    const email =
        document.getElementById("email").value;

    const telefon =
        document.getElementById("telefon").value;

    const betrag =
        document.getElementById("betrag").value;

    const nachricht =
        document.getElementById("nachricht").value;

    const einwilligung =
        document.getElementById("einwilligung").checked;

    // Betrag überprüfen

    if (Number(betrag) <= 0) {

        alert("Bitte gib einen gültigen Spendenbetrag ein.");

        return;
    }

    // Einwilligung überprüfen

    if (!einwilligung) {

        alert("Bitte stimme der Kontaktaufnahme zu.");

        return;
    }

    // E-Mail vorbereiten

    const betreff = encodeURIComponent(
        "Neue Spendenanfrage"
    );

    const text = encodeURIComponent(

        "Neue Spendenanfrage\n\n" +

        "Vorname: " + vorname + "\n" +

        "Nachname: " + nachname + "\n" +

        "E-Mail: " + email + "\n" +

        "Telefon: " + telefon + "\n" +

        "Spendenbetrag: CHF " + betrag + "\n" +

        "Nachricht: " + nachricht

    );

    // Nachricht anzeigen

    document.getElementById("meldung").textContent =
        "Dein E-Mail-Programm wird geöffnet. Bitte sende die Nachricht ab.";

    // E-Mail-Programm öffnen

    window.location.href =
        "mailto:DEINE-EMAIL@BEISPIEL.CH?subject=" +
        betreff +
        "&body=" +
        text;

});
