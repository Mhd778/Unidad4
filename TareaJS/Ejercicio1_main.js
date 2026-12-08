import {
  mostrarNumero,
  mostrarPaises,
  MostrarOrdenInverso,
  mostrarOrdenAlfabetico,
  anadirPrincipio,
  anadirFinal,
  eliminarPrincipio,
  eliminarFinal,
  consultarPosicion,
  consultarNombre,
} from "./Ejercicio1.js";

//array de paises

let paises = ["España", "Francia", "Belgica", "Portugal", "Alemania", "Italia"];
let opcion;
do {
  opcion = prompt(
    "Gestion de paises: \n\n " +
      "1. Mostrar el numero de paises\n" +
      "2. Mostrar listado de paises\n" +
      "3. Añadir un pais\n" +
      "4. Borrar un pais\n" +
      "5. Consultar un pais\n" +
      "0. Salir",
  );

  switch (opcion) {
    case "1":
      mostrarNumero(paises);
    case "2":
      let orden = prompt(
        "En que orden quieres mostrar los Paises:\n\n" +
          "1. Orden Original\n" +
          "2. Orden Alfabetico\n" +
          "3. Orden Inverso",
      );

      switch (orden) {
        case "1":
          alert("Paises en orden Original: " + mostrarPaises(paises));
          break;
        case "2":
          alert(
            "Paises en orden alfabetico: " + mostrarOrdenAlfabetico(paises),
          );
          break;
        case "3":
          alert("Paises en orden Inverso: " + MostrarOrdenInverso(paises));
          break;
        default:
          alert("Opcion No valida.");
      }
      break;
    case "3":
      let anadir = prompt(
        "¿Donde quieres añadir el pais?\n\n" +
          "1. Al principio.\n" +
          "2. al final",
      );

      if (anadir === "1") {
        anadirPrincipio(paises);
      } else if (anadir === "2") {
        anadirFinal(paises);
      } else {
        alert("Opcion No valida.");
      }
      break;

    case "4":
      let borrar = prompt(
        "¿Que Pais quieres borrar?\n\n" +
          "1. Borrar al principio\n" +
          "2. Borrar al final",
      );

      if (borrar === "1") {
        eliminarPrincipio(paises);
      } else if (borrar === "2") {
        eliminarFinal(paises);
      } else {
        alert("Opcion No valida");
      }
      break;

    case "5":
      let consulta = prompt(
        "¿COnsultar por nombre o por posicion?\n\n" +
          "1. Por nombre.\n" +
          "2. Por posicion.",
      );

      if (consulta === "1") {
        alert("Por nombre: " + consultarNombre(paises));
      } else if (consulta === "2") {
        alert("Por posicion: " + consultarPosicion(paises));
      }
      break;

    case "0":
      alert("Hasta Pronto.");
      break;
    default:
      if (opcion !== null) {
        alert("Opcion no es valida");
      }
  }
} while (opcion !== null && opcion !== "0");
