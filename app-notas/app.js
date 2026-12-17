const formulario = document.getElementById("formulario");
const campo = document.getElementById("nota");
const agregar = document.getElementById("agregar");
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");
let ultimaEliminada = null;

function mostrarMensaje(html, tipo) {
 mensaje.innerHTML = html;
 mensaje.className = "mensaje " + tipo;
}

// Prevención de errores: el botón solo se activa si hay texto
campo.addEventListener("input", function () {
 agregar.disabled = campo.value.trim() === "";
});

function crearNota(texto) {
 const li = document.createElement("li");
 const span = document.createElement("span");
 span.textContent = texto;
 const borrar = document.createElement("button");
 borrar.type = "button";
 borrar.className = "boton-secundario";
 borrar.textContent = "Eliminar";
 borrar.setAttribute("aria-label", "Eliminar nota: " + texto);
 borrar.addEventListener("click", function () {
 if (!confirm("¿Eliminar esta nota?")) return;
 ultimaEliminada = { texto: texto, siguiente: li.nextSibling };
 li.remove();
 mostrarMensaje('Nota eliminada. <button type="button" id="deshacer" class="enlace">Deshacer</button>', "info");
 document.getElementById("deshacer").addEventListener("click", function () {
 const nueva = crearNota(ultimaEliminada.texto);
 lista.insertBefore(nueva, ultimaEliminada.siguiente);
 mostrarMensaje("Nota restaurada.", "exito");
 });
 });
 li.append(span, borrar);
 return li;
}

formulario.addEventListener("submit", function (evento) {
 evento.preventDefault();
 const texto = campo.value.trim();
 if (texto === "") return;
 lista.appendChild(crearNota(texto));
 campo.value = "";
 agregar.disabled = true;
 campo.focus();
 mostrarMensaje("Nota agregada.", "exito");
});