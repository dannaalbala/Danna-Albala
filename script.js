function hamburguesa(){
    var menu = document.getElementById("hamburguesa");
    menu.classList.remove("oculto");
    menu.classList.add("slide-in-left");
    var botonMenu = document.getElementById("menu");
    var botonCerrar = document.getElementById("cerrar");
    botonMenu.classList.add("oculto");
    botonCerrar.classList.remove("oculto");
}
function cerrarhamburguesa(){
    var menu = document.getElementById("hamburguesa");
    menu.classList.add("oculto");
    menu.classList.remove("slide-in-left");
    var botonMenu = document.getElementById("menu");
    var botonCerrar = document.getElementById("cerrar");
    botonMenu.classList.remove("oculto");
    botonCerrar.classList.add("oculto");
}