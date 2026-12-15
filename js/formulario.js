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
