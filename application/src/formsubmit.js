const form = document.querySelector(".userform");
const last = document.querySelector(".last");

function onSubmit(event) {
  event.preventDefault();
  const data = new FormData(form);

  const tr = document.createElement("tr");

  const surname = document.createElement("td");
  surname.textContent = data.get("surname");

  const name = document.createElement("td");
  name.textContent = data.get("name");

  const math = document.createElement("td");

  const ukr = document.createElement("td");

  const eng = document.createElement("td");

  const deu = document.createElement("td");

  tr.append(surname, name, math, ukr, eng, deu);
  last.before(tr);

  if (data.get("math")) {
    math.classList.add("yes");
  } else {
    math.classList.add("no");
  }
  if (data.get("ukr")) {
    ukr.classList.add("yes");
  } else {
    ukr.classList.add("no");
  }
  if (data.get("eng")) {
    eng.classList.add("yes");
  } else {
    eng.classList.add("no");
  }
  if (data.get("deu")) {
    deu.classList.add("yes");
  } else {
    deu.classList.add("no");
  }
}

form.addEventListener("submit", onSubmit);

// Дз: Якщо вибрано предмет, синя клітинка
