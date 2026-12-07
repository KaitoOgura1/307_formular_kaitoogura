* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #edf3fb;
  color: #15294a;
  font: 1rem/1.55 system-ui, sans-serif;
}

main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh;
  background: white;
}

.intro {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(1.5rem, 5vw, 4rem);
  background: #12366b;
  color: white;
}

.intro p {
  max-width: 40ch;
}

.eyebrow {
  color: #ffdc56;
  font-weight: 700;
}

h1 {
  margin: 1rem 0 1.5rem;
  font-size: clamp(2.35rem, 5vw, 4.4rem);
  line-height: 1.02;
  letter-spacing: -0.04em;
}

h2 {
  margin: 0;
  font-size: 1.65rem;
}

p {
  margin: 0;
}

form {
  display: grid;
  align-content: center;
  gap: 1rem;
  padding: clamp(1.5rem, 4vw, 3rem);
}

label {
  font-weight: 650;
}

.field {
  display: grid;
  gap: 0.35rem;
  min-width: 0;
}

.details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem;
}

input, select, button {
  font: inherit;
}

input:not([type="checkbox"]), select {
  width: 100%;
  min-height: 3rem;
  padding: 0.65rem 0.8rem;
  border: 1px solid #7789a6;
  border-radius: 0;
  background: white;
  color: inherit;
}

.presets {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
}

button {
  min-height: 2.8rem;
  padding: 0.5rem 0.35rem;
  border: 1px solid #7789a6;
  border-radius: 0;
  background: #f2f6fc;
  color: inherit;
  font-weight: 700;
  cursor: pointer;
}

button:hover,
button[aria-pressed="true"],
button[type="submit"] {
  background: #ffdc56;
  border-color: #715700;
}

button[type="submit"]:hover {
  background: #ffd02c;
}

:focus-visible {
  outline: 3px solid #245dba;
  outline-offset: 3px;
}

.check {
  display: flex;
  align-items: baseline;
  gap: 0.55rem;
  font-weight: 400;
}

.check input {
  flex-shrink: 0;
}

small, #status {
  color: #425674;
}

#status:empty {
  display: none;
}

/* Tablet und Handy */
@media (max-width: 56rem) {
  main {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
  }
}

/* Kleine Handys */
@media (max-width: 35rem) {
  .details {
    grid-template-columns: minmax(0, 1fr);
  }
}