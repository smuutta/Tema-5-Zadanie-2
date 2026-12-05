function calculate(event) {
  event.preventDefault();

  const form = document.getElementById("deposit-form");
  const initialInput = document.getElementById("deposit-initial");
  const rateInput = document.getElementById("deposit-rate");
  const termInput = document.getElementById("deposit-term");

  form.classList.add("was-validated");

  if (!form.checkValidity()) {
    return;
  }

  const initial = Number(initialInput.value);
  const interest = Number(rateInput.value) / 100;
  const years = Number(termInput.value) / 12;
  let result = Math.round(initial * (1 + interest) ** years);

  document.getElementById("deposit-before").textContent = String(initial);
  document.getElementById("deposit-after").textContent = String(result);

  const maxHeight = 100;
  const maxValue = Math.max(initial, result);
  const beforeHeight = Math.max(10, Math.round(initial / maxValue * maxHeight));
  const afterHeight = Math.max(10, Math.round(result / maxValue * maxHeight));

  document.getElementById("bar-before").style.height = beforeHeight + "px";
  document.getElementById("bar-after").style.height = afterHeight + "px";
}

document.getElementById("deposit-form").addEventListener("submit", calculate);
