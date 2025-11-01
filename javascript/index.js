
var tituloPrincipal = document.createElement("h1");
tituloPrincipal.textContent = "GUÍA DEFINITIVA: HTML";
document.body.append(tituloPrincipal);

var descripcion = document.createElement("p");
descripcion.innerHTML = "Seleccione un ejercicio para practicar las etiquetas solicitadas en clase";
document.body.append(descripcion);

var subtitulo = document.createElement("h2");
subtitulo.textContent = "EJERCICIOS";
document.body.append(subtitulo);

var enlaceEj1 = document.createElement("a");
enlaceEj1.href = "./html/ejercicio1.html";
enlaceEj1.textContent = "Ejercicio 1";
document.body.append(enlaceEj1);

var espacio1 = document.createElement("p");
document.body.append(espacio1);

var enlaceEj2 = document.createElement("a");
enlaceEj2.href = "./html/ejercicio2.html";
enlaceEj2.textContent = "Ejercicio 2";
document.body.append(enlaceEj2);

var espacio2 = document.createElement("p");
document.body.append(espacio2);

var enlaceEj3 = document.createElement("a");
enlaceEj3.href = "./html/ejercicio3.html";
enlaceEj3.textContent = "Ejercicio 3";
document.body.append(enlaceEj3);
