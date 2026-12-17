const nota = document.getElementById("nota");
const lista = document.getElementById("lista");
document.getElementById("add").addEventListener("click", function () {
 const li = document.createElement("li");
 li.innerHTML = nota.value + ' <a href="#">x</a>';
 li.querySelector("a").addEventListener("click", function () { li.remove(); });
 lista.appendChild(li);
 nota.value = "";
});