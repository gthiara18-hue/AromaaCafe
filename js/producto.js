//==============================//MODAL PRODUCTOS//==============================
const modal = document.getElementById("modalProducto");
const botones = document.querySelectorAll(".btn-vermas");
const cerrar = document.getElementById("cerrarModal");
const modalImagen = document.getElementById("modalImagen");
const modalTitulo = document.getElementById("modalTitulo");
const modalCategoria = document.getElementById("modalCategoria");
const modalDescripcion = document.getElementById("modalDescripcion");
const modalPrecio = document.getElementById("modalPrecio");
botones.forEach(boton=>{
    boton.addEventListener("click",()=>{
        modal.style.display="flex";
        modalImagen.src=boton.dataset.imagen;
        modalTitulo.textContent=boton.dataset.nombre;
        modalCategoria.textContent=boton.dataset.categoria;
        modalDescripcion.textContent=boton.dataset.descripcion;
        modalPrecio.textContent=boton.dataset.precio;
    });
});
cerrar.onclick=()=>{
    modal.style.display="none";
}
window.addEventListener("click",(e)=>{
    if(e.target===modal){
        modal.style.display="none";
    }
});