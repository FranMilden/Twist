const barraNav=document.querySelector("header");
const logo=document.querySelector(".img-logo");
const flecha=document.querySelector(".flecha")
const caja=document.querySelector(".contenedor-hijo");
const secComienzo=document.querySelector("#comienzo");
const secSobNos=document.querySelector("#sobreNosotros");
const secServicios=document.querySelector("#servicios");
const secPregFrec=document.querySelector("#pregFrec");
const botones=document.querySelectorAll(".botonNavegacion");
const botSobNos=document.querySelector(`header a[href="#sobreNosotros"]`);
const botServicios=document.querySelector(`a[href="#servicios"]`);
const botPregFrec=document.querySelector(`a[href="#pregFrec"]`);
const logoBarraNav=document.querySelector(".logo img");
const escenario=document.querySelector(".escenario")
const tituloOriginal=document.title;

const cantSer=document.querySelectorAll(".rueda li");
const servicios=cantSer.length;
document.documentElement.style.setProperty('--cantSer',servicios);
let indAnt=-1;


let scrollA=0;
let scroll=0;
let escondido=0;

//Animacion rueda de sección Servicios
function girarRueda(){
    const cajaServ=secServicios.getBoundingClientRect();
    const topSer=-cajaServ.top;
    const recorrido=cajaServ.height-escenario.getBoundingClientRect().height;
    let progresoR=topSer/recorrido;
    progresoR=Math.min(1,Math.max(0,progresoR))
    progresoR=progresoR*servicios;
    let seccion=Math.floor(progresoR);
    seccion=Math.min(servicios-1,seccion);
    
    if(seccion!=indAnt){
        if(indAnt!=-1){
            cantSer[indAnt].classList.remove("enPantalla");
        }
        cantSer[seccion].classList.add("enPantalla");
        indAnt=seccion;
    }
}


window.addEventListener("scroll", function(){  
    //Animacion Comienzo y Sobre Nosotros
    scroll=window.scrollY;
    scroll=scroll/window.innerHeight;
    scroll=Math.min(scroll,1);
    caja.style.opacity=scroll;
    logo.style.opacity=1-scroll
    flecha.style.opacity=0.5-scroll
    logo.style.transform=`translate(-50%,calc(-50% + ${-(scroll*10)}vh))`
    flecha.style.transform=`translate(-45%,calc(-50% + ${-(scroll*10)}vh))`
    caja.style.transform=`translate(-50%,calc(-50% + ${-(1-scroll)*-35}vh))`
    
    //Cambio de color segun la sección
    let elegido=null;
    if(scroll>=0.5){
        elegido=botSobNos;
    }
    if(secServicios.getBoundingClientRect().top<=window.innerHeight/2){
        elegido=botServicios;
    }
    if(secPregFrec.getBoundingClientRect().top<=window.innerHeight/2){
        elegido=botPregFrec;
    }
    botones.forEach(enlace => enlace.classList.remove("activo"));
    if(elegido){
        elegido.classList.add("activo");
    }
    if(elegido==null){
        logoBarraNav.src="assets/img/Logo_W_Verde.png";
    }else{
        logoBarraNav.src="assets/img/Logo_W_Blanco.png";
    }

    girarRueda();
})

girarRueda();
const boton=document.querySelector(".boton-menu");
const nav=document.querySelector("header nav")
const contactoBoton=document.querySelector(".contacto-arriba button");
const botonLateral=document.querySelector(".contacto-lateral button");
const opcionesLateral=document.querySelector(".opciones-lateral");
const opciones=document.querySelector(".contacto-arriba .opciones");
const difuminacion=document.querySelector(".difuminacion");

boton.addEventListener("click",function(){
    nav.classList.toggle("abierto");
    difuminacion.classList.toggle("abierto")
})
difuminacion.addEventListener("click",function(){
    nav.classList.remove("abierto");
    difuminacion.classList.remove("abierto");
})
nav.addEventListener("click",function(e){
    if(e.target.closest("a")){
        nav.classList.remove("abierto");
        difuminacion.classList.remove("abierto");
    }
})
contactoBoton.addEventListener("click",function(){
    opciones.classList.toggle("haciaAbajo",barraNav.getBoundingClientRect().top<=1);
    opciones.classList.toggle("abierto");
})
botonLateral.addEventListener("click", function(){
    opcionesLateral.classList.toggle("abierto");
})

let hideTimer;
let showTimer;
document.addEventListener("visibilitychange",function(){
    clearTimeout(showTimer);
    if(document.hidden){
        hideTimer=setTimeout(()=>{document.title="¡Te extrañamos! | Twist"},1000);
    }else{
        clearTimeout(hideTimer);
        showTimer=setTimeout(()=>{document.title=tituloOriginal},1000);
    }
})

    
