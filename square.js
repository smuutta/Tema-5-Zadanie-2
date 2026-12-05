function square(event) {
  event.preventDefault();

  const form = document.getElementById("square-form");
  const result = document.getElementById("result");

  form.classList.add("was-validated");

  if (!form.checkValidity()) {
    result.textContent = "Заполните все поля.";
    return;
  }

  const a = Number(document.getElementById("coefficient-a").value);
  const b = Number(document.getElementById("coefficient-b").value);
  const c = Number(document.getElementById("coefficient-c").value);

  if (a === 0) {
    result.textContent = "Коэффициент A не может быть равен нулю.";
    return;
  }

  const discriminant = b * b - 4 * a * c;

  if (discriminant > 0) {
    const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
    const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
    result.textContent = "D = " + discriminant + "\nДва корня: x₁ = " + x1.toFixed(2) + ", x₂ = " + x2.toFixed(2);
  } else if (discriminant === 0) {
    const x = -b / (2 * a);
    result.textContent = "D = 0\nОдин корень: x = " + x.toFixed(2);
  } else {
    result.textContent = "D = " + discriminant + "\nКорней нет. D < 0";
  }
}

document.getElementById("square-form").addEventListener("submit", square);
