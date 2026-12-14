const formular = document.getElementById("donationForm");
const betrag = document.getElementById("amount");
const betragButtons = formular.querySelectorAll("[data-amount]");
const absendeButton = formular.querySelector('button[type="submit"]');
const statusMeldung = document.getElementById("status");

function auswahlAktualisieren() {
  for (const button of betragButtons) {
    const ausgewaehlt = Number(button.dataset.amount) === betrag.valueAsNumber;
    button.setAttribute("aria-pressed", String(ausgewaehlt));
  }
}

for (const button of betragButtons) {
  button.addEventListener("click", () => {
    betrag.value = button.dataset.amount;
    auswahlAktualisieren();
  });
}

betrag.addEventListener("input", auswahlAktualisieren);

formular.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (absendeButton.disabled) {
    return;
  }

  delete statusMeldung.dataset.erfolg;
  absendeButton.disabled = true;
  statusMeldung.textContent = "Spendenanfrage wird gespeichert …";

  try {
    const antwort = await fetch(formular.action, {
      method: formular.method,
      headers: { Accept: "application/json" },
      body: new FormData(formular)
    });

    const inhaltstyp = antwort.headers.get("Content-Type") ?? "";

    if (!inhaltstyp.includes("application/json")) {
      statusMeldung.textContent =
        "PHP hat keine JSON-Antwort geliefert. Öffne das Formular über den lokalen PHP-Server.";
      return;
    }

    const ergebnis = await antwort.json();
    statusMeldung.dataset.erfolg = String(antwort.ok);
    statusMeldung.textContent = ergebnis.meldung;

    if (antwort.ok) {
      formular.reset();
      auswahlAktualisieren();
    }
  } catch {
    statusMeldung.textContent =
      "Die Antwort konnte nicht gelesen werden. Prüfe den lokalen PHP-Server.";
  } finally {
    absendeButton.disabled = false;
  }
});

auswahlAktualisieren();
