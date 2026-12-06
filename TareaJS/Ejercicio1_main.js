/* eslint-disable no-fallthrough */
/* eslint-disable no-case-declarations */

import {
  mostrarNumero,
  mostrarPaises,
  mostrarInverso,
  mostrarOrdenados,
  anadirPrincipio,
  anadirFinal,
  borrarPrincipio,
  borrarFinal,
  consultarPosicion,
  consultarNombre,
} from "./Ejercicio1.js";

//array de paises
let paises = ["España", "Francia", "Italia", "Alemania", "Portugal"];
let opcion;

do {
  opcion = prompt(
    "Gestion de paises:\n\n" +
      "1. Mostrar numero de paises\n" +
      "2. Mostrar los paises\n" +
      "3. Añadir el pais\n" +
      "4. Eliminar el pais\n" +
      "5. Consultar paises\n" +
      "0. Salir",
  );

  switch (opcion) {
    case "1":
      mostrarNumero(paises);
      break;
    case "2":
      let orden = prompt(
        "¿Como quieres mostrar los paises?\n\n" +
          "1. Orden original\n" +
          "2. Orden Inverso\n" +
          "3. Orden Alfabético",
      );

      switch (orden) {
        case "1":
          mostrarPaises(paises);
          break;
        case "2":
          mostrarInverso(paises);
          break;
        case "3":
          mostrarOrdenados(paises);
          break;
        default:
          alert("Opcion no valida");
          break;
      }

    case "3":
      let anadir = prompt(
        "¿Donde quieres añadir el pais al principio o al final?\n" +
          "1. Añadir al principio\n" +
          "2. Añadir al final",
      );

      if (anadir === "1") {
        anadirPrincipio(paises);
      } else if (anadir === "2") {
        anadirFinal(paises);
      } else {
        alert("Opcion no valida");
      }
      break;

    case "4":
      let eliminar = prompt(
        "¿Que pais quieres eliminar al principio o al final ?\n" +
          "1. Eliminar al principio\n" +
          "2. Eliminar al final",
      );

      if (eliminar === "1") {
        borrarPrincipio(paises);
      } else if (eliminar === "2") {
        borrarFinal(paises);
      } else {
        alert("Opción no válida.");
      }
      break;

    case "5":
      let consulta = prompt(
        "¿Que quieres consulatr el pais?\n" +
          "1. Por posicion\n" +
          "2. Por nombre",
      );

      if (consulta === "1") {
        consultarPosicion(paises);
      } else if (consulta === "2") {
        consultarNombre(paises);
      } else {
        alert("Opción no válida.");
      }
      break;

    case "0":
      alert("Hasta pronto.");
      break;
    default:
      if (opcion !== null) {
        alert("Opcion No valida");
      }
  }
} while (opcion !== "0" && opcion !== null);
