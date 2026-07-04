const slides = document.querySelectorAll(".slide");
const puntos = document.querySelectorAll(".punto");
let indice = 0;
function mostrarSlide(n){
    slides.forEach(slide => slide.classList.remove("activo"));
    puntos.forEach(punto => punto.classList.remove("activo"));
    slides[n].classList.add("activo");
    puntos[n].classList.add("activo");
}
function siguiente(){
    indice++;
    if(indice >= slides.length){
        indice = 0;
    }
    mostrarSlide(indice);
}
puntos.forEach((punto,i)=>{
    punto.addEventListener("click",()=>{
        indice=i;
       mostrarSlide(indice);
    });
});
setInterval(siguiente,5000);