//========================================//FORMULARIO CONTACTO//========================================
const formulario = document.getElementById("formContacto");

if(formulario){
    formulario.addEventListener("submit", function(e){
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const asunto = document.getElementById("asunto").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        if(nombre === "" || correo === "" || asunto === "" || mensaje === ""){
            alert("Por favor complete todos los campos.");
            return;
        }
        const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!expresionCorreo.test(correo)){
            alert("Ingrese un correo electrónico válido.");
            return;
        }
        alert("¡Mensaje enviado correctamente! Gracias por comunicarte con Aroma Café.");
        formulario.reset();
    });
}