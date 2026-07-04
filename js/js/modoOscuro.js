const botonModo = document.getElementById("modoOscuro");

// Verifica si existe una preferencia guardada
if(localStorage.getItem("tema") === "oscuro"){
    document.body.classList.add("oscuro");
    botonModo.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

// Evento del botón
botonModo.addEventListener("click",()=>{
    document.body.classList.toggle("oscuro");

    // Si está oscuro
    if(document.body.classList.contains("oscuro")){
        localStorage.setItem("tema","oscuro");
        botonModo.innerHTML='<i class="fa-solid fa-sun"></i>';
    }
    // Si está claro
    else{
        localStorage.setItem("tema","claro");
        botonModo.innerHTML='<i class="fa-solid fa-moon"></i>';
    }
});