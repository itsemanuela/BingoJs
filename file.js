const tabellone = document.getElementById("tabellone");

for (let i = 1; i <= 90; i++) {
  const cella = document.createElement("div");
  cella.innerText = i;
  cella.id = "tab-" + i;
  tabellone.appendChild(cella);
}

const button = document.createElement("button");
button.innerText = "Estrai un numero!";
button.classList.add("button");
tabellone.appendChild(button);
console.log(button);

const numeriusciti = [];

button.addEventListener("click", function (e) {
  e.preventDefault();
  if (numeriusciti.length === 90) {
    alert("Tombola!");
    return;
  }

  let numero;
  do {
    numero = Math.floor(Math.random() * 90 + 1);
  } while (numeriusciti.includes(numero));
  numeriusciti.push(numero);
  console.log(numeriusciti);

  const illuminazione = document.getElementById("tab-" + numero);
  illuminazione.classList.add("illuminazione");
  spanNumero.innerText = numero;
});
