/* eslint-disable no-useless-assignment */
/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */

//1. Creamos la clase Cliente
class Cliente {
  constructor(nombre, localidad, cuota) {
    this.nombre = nombre;
    this.localidad = localidad;
    this.cuota = cuota;
  }
}

//2. Creamos el array de clientes

let clientes = [
  new Cliente("Lausa", "Santander", 50),
  new Cliente("Alvaro", "Castro", 50),
  new Cliente("Igor", "Castro", 60),
  new Cliente("Ivan", "Santander", 40),
  new Cliente("Monica", "Zamora", 30),
  new Cliente("Javi", "Bilbao", 30),
  new Cliente("David", "Bilbao", 50),
];

//3. Mostrar todos los clientes

function mostrarTodos() {
  let html = "<h2>Todo los Clientes </h2>";

  html += "<table border='1'>";

  html += "<tr><th>Nombre</th><th>Localidad</th><th>Cuota</th></tr>";

  for (let cliente of clientes) {
    html += "<tr>";
    html += "<td>" + cliente.nombre + "</td>";
    html += "<td>" + cliente.localidad + "</td>";
    html += "<td>" + cliente.cuota + "</td>";
    html += "</tr>";
  }

  html += "</table>";

  document.getElementById("resultado").innerHTML = html;
}

function buscarLocalidad() {
  let localidad = prompt("Introduce una localidad: ");

  if (localidad == null || localidad.trim() == "") {
    return;
  }

  let filtrados = clientes.filter(function (cliente) {
    return (
      cliente.localidad.toLowerCase() == localidad.trim().toLocaleLowerCase()
    );
  });

  let html = "<h2>Clientes de " + localidad + "</h2>";

  html += "<table border='1'>";
  html += "<tr><th>Nombre</th><th>Cuota</th></tr>";

  for (let cliente of filtrados) {
    html += "<tr>";
    html += "<td>" + cliente.nombre + "</td>";
    html += "<td>" + cliente.cuota + "</td>";
    ("</tr>");
  }

  html += "</table>";

  if (filtrados == 0) {
    html += "<p> No se encontraro clientes. </p>";
  }

  document.getElementById("resultado").innerHTML = html;
}

//3. Buscar por cuota
function buscarCuota() {
  let cuota = Number(prompt("Introduce una cuota: "));

  let filtrados = clientes.filter(function (cliente) {
    return cliente.cuota > cuota;
  });

  let html = "<h2>Clientes con cuota superior a " + cuota + "</h2>";

  html += "<table border='1'>";
  html += "<tr><th>Nombre</th><th>LOcalidad</th><th>Cuota</th></tr>";

  for (let cliente of clientes) {
    html += "<tr>";
    html += "<td>" + cliente.nombre + "</td>";
    html += "<td>" + cliente.localidad + "</td>";
    html += "<td>" + cliente.cuota + "</td>";
    ("</tr>");
  }

  html += "</table>";

  if (filtrados == 0) {
    html += "<p> No se econtraron Clientes.</p>";
  }

  document.getElementById("resultado").innerHTML = html;
}
