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