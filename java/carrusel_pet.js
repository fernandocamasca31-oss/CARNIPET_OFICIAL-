
// JavaScript Document

const contenedor = document.querySelector(".contenedor-imagenes");

let posicion = 0;
let imagenActual = 0;

// Crear difuminado izquierdo
const difuminadoIzquierdo = document.createElement("div");
difuminadoIzquierdo.style.position = "absolute";
difuminadoIzquierdo.style.left = "0";
difuminadoIzquierdo.style.top = "0";
difuminadoIzquierdo.style.width = "150px";
difuminadoIzquierdo.style.height = "100%";
difuminadoIzquierdo.style.background =
    "linear-gradient(to right, black, transparent)";
difuminadoIzquierdo.style.zIndex = "10";
difuminadoIzquierdo.style.pointerEvents = "none";

// Crear difuminado derecho
const difuminadoDerecho = document.createElement("div");
difuminadoDerecho.style.position = "absolute";
difuminadoDerecho.style.right = "0";
difuminadoDerecho.style.top = "0";
difuminadoDerecho.style.width = "150px";
difuminadoDerecho.style.height = "100%";
difuminadoDerecho.style.background =
    "linear-gradient(to left, black, transparent)";
difuminadoDerecho.style.zIndex = "10";
difuminadoDerecho.style.pointerEvents = "none";

// Agregar difuminados al carrusel
const carrusel = contenedor.parentElement;

carrusel.style.position = "relative";
carrusel.style.overflow = "hidden";

carrusel.appendChild(difuminadoIzquierdo);
carrusel.appendChild(difuminadoDerecho);

// Movimiento del carrusel
function moverCarrusel() {

    imagenActual++;

    if (imagenActual >= 3) {
        imagenActual = 0;
    }

    // Obtener el ancho actual del carrusel
    posicion = imagenActual * carrusel.clientWidth;

    contenedor.style.transition = "transform 1s ease";
    contenedor.style.transform = `translateX(-${posicion}px)`;
}

// Adaptar al cambiar el tamaño de pantalla
window.addEventListener("resize", () => {

    posicion = imagenActual * carrusel.clientWidth;

    contenedor.style.transition = "none";
    contenedor.style.transform = `translateX(-${posicion}px)`;

});

setInterval(moverCarrusel, 3000);
