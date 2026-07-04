//==============================////MODAL GALERÍA//==============================//
const modal = document.getElementById("modalGaleria");
const imagenModal = document.getElementById("imagenModal");
const cerrar = document.getElementById("cerrarGaleria");

const fotos = document.querySelectorAll(".foto img");

// Abrir modal
fotos.forEach(foto =>{
    foto.addEventListener("click",()=>{
        modal.style.display="flex";
        imagenModal.src=foto.src;
        imagenModal.alt=foto.alt;
    });
});

// Cerrar con la X
cerrar.addEventListener("click",()=>{
    modal.style.display="none";
});

// Cerrar haciendo clic fuera de la imagen
modal.addEventListener("click",(e)=>{
    if(e.target===modal){
        modal.style.display="none";
    }
});