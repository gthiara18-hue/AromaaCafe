//========================================//ACCORDION PREGUNTAS//========================================
const items = document.querySelectorAll(".item");

items.forEach(item => {
    const boton = item.querySelector(".accordion-btn");
    boton.addEventListener("click", () => {

        // Cierra todas las preguntas
        items.forEach(i => {
            if(i !== item){
                i.classList.remove("activo");
            }
        });

        // Abre o cierra la actual
        item.classList.toggle("activo");
    });
});