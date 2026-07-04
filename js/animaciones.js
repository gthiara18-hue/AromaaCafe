const elementos = document.querySelectorAll("section");

function mostrarElementos(){
    elementos.forEach((elemento)=>{
        const posicion = elemento.getBoundingClientRect().top;
        const pantalla = window.innerHeight;
        if(posicion < pantalla - 120){
            elemento.classList.add("mostrar");
        }
    });
}
window.addEventListener("scroll",mostrarElementos);
mostrarElementos();