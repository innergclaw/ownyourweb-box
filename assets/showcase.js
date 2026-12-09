"use strict";
const form = document.querySelector("#controls");
const nameInput = document.querySelector("#brand");
const headline = document.querySelector("#headline");
function updatePreview() {
  document.querySelector("#demo-brand").textContent = nameInput.value.trim() || nameInput.defaultValue;
  document.querySelector("#demo-headline").textContent = headline.value.trim() || headline.defaultValue;
  document.querySelector("#sample").dataset.palette = form.elements.palette.value;
}
form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("input", updatePreview);
form.addEventListener("reset", () => requestAnimationFrame(updatePreview));
updatePreview();
