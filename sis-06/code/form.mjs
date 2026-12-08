import { checkAvailability } from "./availability.mjs";

const form = document.querySelector("#session");
form.addEventListener("submit", event => {
  event.preventDefault();
  const fields = form.elements;
  const result = checkAvailability({
    start: fields.start.value,
    durationMinutes: fields.durationMinutes.valueAsNumber,
    now: fields.now.value,
    roomBlocked: fields.roomBlocked.checked,
  });
  for (const [field, value] of Object.entries(result)) {
    document.getElementById(field).textContent = String(value);
  }
  document.getElementById("result").hidden = false;
});
