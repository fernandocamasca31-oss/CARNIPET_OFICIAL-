
// Seleccionar todas las imágenes de la galería
const imagenes = document.querySelectorAll(".imagen");

// Seleccionar el visor único
const visor = document.getElementById("visor");
const imagenGrande = document.getElementById("imagenGrande");
const cerrar = document.getElementById("cerrar");

// Abrir cualquier imagen al hacer clic
imagenes.forEach(function(imagen) {
    imagen.addEventListener("click", function() {
        imagenGrande.src = this.src;
        imagenGrande.alt = this.alt;

        visor.style.display = "flex";
    });
});

// Cerrar con la X
cerrar.addEventListener("click", function() {
    visor.style.display = "none";
    imagenGrande.src = "";
});

// Cerrar al hacer clic en el fondo oscuro
visor.addEventListener("click", function(evento) {
    if (evento.target === visor) {
        visor.style.display = "none";
        imagenGrande.src = "";
    }
});

// Cerrar al pulsar Escape
document.addEventListener("keydown", function(evento) {
    if (evento.key === "Escape") {
        visor.style.display = "none";
        imagenGrande.src = "";
    }
});
