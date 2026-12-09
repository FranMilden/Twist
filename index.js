const barraNav=document.querySelector("header");
let scroll=0;
let escondido=0;
window.addEventListener("scroll", function(){    
    const movimiento=window.scrollY-scroll;
    escondido=escondido+movimiento;
    escondido=Math.max(escondido,0);
    escondido=Math.min(escondido,barraNav.offsetHeight);
    barraNav.style.transform=`translateY(-${escondido}px)`
    scroll=window.scrollY;
})

const boton=document.querySelector("header button");
const nav=document.querySelector("header nav")
let difuminacion=document.querySelector(".difuminacion");
boton.addEventListener("click",function(){
    nav.classList.toggle("abierto");
    difuminacion.classList.toggle("abierto")
})
difuminacion.addEventListener("click",function(){
    nav.classList.remove("abierto");
    difuminacion.classList.remove("abierto");
})
nav.addEventListener("click",function(){
    nav.classList.remove("abierto");
    difuminacion.classList.remove("abierto");
})