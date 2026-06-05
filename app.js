
var tareas = [];
var idContador = 0;


var inputTarea = document.getElementById("input-tarea");
var selectCategoria = document.getElementById("select-categoria");
var inputOtra = document.getElementById("input-otra");
var campoOtra = document.getElementById("campo-otra");
var errorMensaje = document.getElementById("error-mensaje");
var listaTareas = document.getElementById("lista-tareas");
var spanCompletadas = document.getElementById("completadas");
var spanTotal = document.getElementById("total");

console.log("app.js cargado — referencias al DOM obtenidas correctamente");


selectCategoria.addEventListener("change", function () {
  if (selectCategoria.value === "otra") {
    campoOtra.style.display = "block";
    console.log("Campo 'Otra categoría' visible — usuario eligió 'Otra...'");
  } else {
    campoOtra.style.display = "none";
    inputOtra.value = "";
  }
});


function agregarTarea() {
  var texto = inputTarea.value.trim();
  var categoriaRaw = selectCategoria.value;
  var categoria;

  
  if (categoriaRaw === "otra") {
    categoria = inputOtra.value.trim();
    if (categoria === "") {
      categoria = "🗂 Otra";
    }
  } else {
    categoria = categoriaRaw;
  }

  
  if (texto === "") {
    errorMensaje.textContent = "⚠ El campo de tarea no puede estar vacío.";
    console.log("Intento de agregar tarea fallido — campo vacío");
    return;
  }

  if (categoria === "") {
    errorMensaje.textContent = "⚠ Elige una categoría para la tarea.";
    console.log("Intento de agregar tarea fallido — sin categoría");
    return;
  }

  // Limpiar error si todo está bien
  errorMensaje.textContent = "";

  // Crear objeto de tarea
  idContador++;
  var nuevaTarea = {
    id: idContador,
    texto: texto,
    categoria: categoria,
    hecha: false,
    urgente: false
  };

  tareas.push(nuevaTarea);
  console.log("Tarea agregada:", nuevaTarea);

  // Limpiar formulario
  inputTarea.value = "";
  selectCategoria.value = "";
  inputOtra.value = "";
  campoOtra.style.display = "none";

  renderizarLista();
  actualizarContador();
}

function marcarHecha(id) {
  for (var i = 0; i < tareas.length; i++) {
    if (tareas[i].id === id) {
      tareas[i].hecha = !tareas[i].hecha;
      console.log("Estado 'hecha' cambiado para tarea id=" + id + " → hecha=" + tareas[i].hecha);
      break;
    }
  }
  renderizarLista();
  actualizarContador();
}


function marcarUrgente(id) {
  for (var i = 0; i < tareas.length; i++) {
    if (tareas[i].id === id) {
      tareas[i].urgente = !tareas[i].urgente;
      console.log("Estado 'urgente' cambiado para tarea id=" + id + " → urgente=" + tareas[i].urgente);
      break;
    }
  }
  renderizarLista();
}


function eliminarTarea(id) {
  var ok = confirm("¿Estás seguro de que quieres eliminar esta tarea?");
  if (ok) {
    tareas = tareas.filter(function (t) { return t.id !== id; });
    console.log("Tarea eliminada — id=" + id);
    renderizarLista();
    actualizarContador();
  } else {
    console.log("Eliminación cancelada por el usuario — id=" + id);
  }
}


function renderizarLista() {
  listaTareas.innerHTML = "";

  if (tareas.length === 0) {
    listaTareas.innerHTML = "<li style='text-align:center; color:#a0aec0; padding:20px;'>No hay tareas aún. ¡Agrega una! 🎯</li>";
    return;
  }

  for (var i = 0; i < tareas.length; i++) {
    var t = tareas[i];
    var li = document.createElement("li");

    // Aplicar clases de estado
    if (t.hecha) li.classList.add("hecha");
    if (t.urgente) li.classList.add("urgente");

    // Texto del botón hecha según estado
    var textoBotonHecha = t.hecha ? "↩ Deshacer" : "✓ Hecha";
    var textoBotonUrgente = t.urgente ? "🔕 Normal" : "🔴 Urgente";

    li.innerHTML =
      '<div class="tarea-info">' +
        '<span class="tarea-emoji">' + obtenerEmoji(t.categoria) + '</span>' +
        '<span class="tarea-texto">' + t.texto + '</span>' +
      '</div>' +
      '<div class="tarea-botones">' +
        '<button class="btn-hecha" onclick="marcarHecha(' + t.id + ')">' + textoBotonHecha + '</button>' +
        '<button class="btn-urgente" onclick="marcarUrgente(' + t.id + ')">' + textoBotonUrgente + '</button>' +
        '<button class="btn-eliminar" onclick="eliminarTarea(' + t.id + ')">🗑 Eliminar</button>' +
      '</div>';

    listaTareas.appendChild(li);
  }
}


function obtenerEmoji(categoria) {
  if (categoria.includes("Trabajo")) return "💼";
  if (categoria.includes("Estudio")) return "📚";
  if (categoria.includes("Personal")) return "🏠";
  if (categoria.includes("Urgente")) return "🔴";
  return "🗂";
}


function actualizarContador() {
  var total = tareas.length;
  var completadas = tareas.filter(function (t) { return t.hecha; }).length;
  spanTotal.textContent = total;
  spanCompletadas.textContent = completadas;
}


document.getElementById("btn-limpiar").addEventListener("click", function () {
  var completadas = tareas.filter(function (t) { return t.hecha; });
  var cantidad = completadas.length;

  if (cantidad === 0) {
    alert("No hay tareas completadas para limpiar.");
    return;
  }

  var ok = confirm("¿Eliminar " + cantidad + " tarea(s) completada(s)?");
  if (ok) {
    tareas = tareas.filter(function (t) { return !t.hecha; });
    console.log("Limpieza de completadas ejecutada — se eliminaron " + cantidad + " tarea(s)");
    renderizarLista();
    actualizarContador();
  }
});


inputTarea.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    agregarTarea();
  }
});


document.getElementById("btn-agregar").onclick = agregarTarea;

// Inicializar contador
actualizarContador();
console.log("Task Manager inicializado y listo para usar");