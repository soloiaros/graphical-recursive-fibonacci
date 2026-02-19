import displaySequence from "./visuals.js";

const lengthInput = document.getElementById('sequence');
const lengthLabel = document.querySelector('label[for="sequence"]');
lengthInput.addEventListener('input', () => {
  const newLength = Math.min(15, Math.max(lengthInput.value, 2));
  lengthLabel.textContent = `n of entries in sequence (${newLength})`;
  displaySequence(newLength);
});
displaySequence(5);