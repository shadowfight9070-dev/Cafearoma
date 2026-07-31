// ===============================
// CAFÉ AROMA 2.0
// ===============================

// Bienvenida
window.onload = function () {
    console.log("☕ Bienvenido a Café Aroma");
};

// Botones "Ordenar"
const botones = document.querySelectorAll(".card button");

botones.forEach(function(boton){

    boton.addEventListener("click", function(){

        alert("☕ Gracias por tu pedido. ¡Pronto estará listo!");

    });

});

// Botón principal
const btnMenu = document.querySelector(".btn1");

btnMenu.addEventListener("click", function(){

    alert("Aquí aparecerá el menú completo.");

});

// Botón Ordenar
const btnOrdenar = document.querySelector(".btn2");

btnOrdenar.addEventListener("click", function(){

    alert("Función de pedidos próximamente.");

});
