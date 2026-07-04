const modal = document.getElementById("modalNoticias");
const botones = document.querySelectorAll(".btn-leer");
const cerrar = document.getElementById("cerrarNoticias");

const modalImg = document.getElementById("modalImg");
const modalFecha = document.getElementById("modalFecha");
const modalTitulo = document.getElementById("modalTitulo");
const modalTexto = document.getElementById("modalTexto");
if(modal && cerrar){
    botones.forEach(boton=>{
        boton.addEventListener("click",()=>{
            modal.style.display="flex";
            modalImg.src=boton.dataset.imagen;
            modalFecha.textContent=boton.dataset.fecha;
            modalTitulo.textContent=boton.dataset.titulo;
            modalTexto.textContent=boton.dataset.texto;
        });
    });
    cerrar.addEventListener("click",()=>{
        modal.style.display="none";
    });
    window.addEventListener("click",(e)=>{
        if(e.target===modal){
            modal.style.display="none";
        }
    }); 
}