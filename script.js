const hojas = document.querySelectorAll(".hoja");
let indice = 0;

function pasarPagina() {
  if (indice < hojas.length) {
    hojas[indice].classList.add("volteada");
    indice++;
  }
}

setInterval(pasarPagina, 3000);
