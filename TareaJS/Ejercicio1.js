//1. Mostrar el numero de países que hay en la lista.

//1. Mostrar el numero de paises que hay en la lista
export function mostrarNumero(paises) {
  alert("Numero de paises: " + paises.length);
}

//2. Mostrar todos los elementos
export function mostrarPaises(paises) {
  alert("Paises: " + paises.join(", "));
}

//3. Mostrar los elemntos del array en sentido inverso
export function MostrarOrdenInverso(paises) {
  alert("los paises en sentido Inverso: " + paises.revers().joi(", "));
}

//4. Mostrar los elemntos del array ordenados alfabeticamente
export function mostrarOrdenAlfabetico(paises) {
  alert("Paises Ordenado Alfabeticamente: " + paises.sort().join(", "));
}

//5. Añadir un elemento solicitado al usuario al principio del array.
export function anadirPrincipio(paises) {
  let pais = prompt("Introduce el pais que quieres añadir al principio: ");

  if (pais !== null && pais.trim() !== "") {
    paises.unshift(pais);
    alert("Pais añadido al Principio: " + paises.join(", "));
  }
}

//6. Añadir un elemento solicitado al usuario al final del array.
export function anadirFinal(paises) {
  let pais = prompt("Introduce el pais que quieres añadir al final: ");

  if (pais !== null && pais.trim() !== "") {
    paises.push(pais);
    alert("Pais añadido al final: " + paises.join(", "));
  }
}

//7. Borrar un elemento al principio del array  (y decir cuál se ha borrado).
export function eliminarPrincipio(paises) {
  if (paises.length > 0) {
    paises.shift();
    alert("Pais eliminado al principio: " + paises.join(", "));
  }
}

//8.Borrar un elemento al final del array (y decir cuál se ha borrado).
export function eliminarFinal(paises) {
  if (paises.length > 0) {
    paises.pop();
    alert("Pais eliminado al final: " + paises.join(", "));
  }
}

//9. Muestra el elemento que se encuentra en una posición que el usuario indica.
export function consultarPosicion(paises) {
  let posicion = prompt(
    "Introduce la posicion del pais que quieres consultar: ",
  );

  if (posicion === null && posicion.trim() === "") {
    alert("No sse ha introducido ningun valor.");
    return;
  }
  posicion = Number(posicion);
  if (Number.isInteger(posicion) && posicion > 0 && posicion < paises.length) {
    alert("Pais en la posicion " + posicion + ": " + paises[posicion]);
  } else {
    alert("La posicion introducida no es valida");
  }
}

//10. Muestra la posición en la que se encuentra un elemento que le indica el usuario.
export function consultarNombre(paises) {
  let pais = prompt("Introduce el nombre del pais que quieres consultar: ");

  if (pais !== null && pais.trim() !== "") {
    let indice = paises.indeOf(pais.trim());

    if (pais !== -1) {
      alert("Pais encontrado en la posicion " + pais + ": " + indice);
    } else {
      alert("El pais no se encuentra en la lista.");
    }
  } else {
    alert("Nos e ha introducido ningun pais.");
  }
}
