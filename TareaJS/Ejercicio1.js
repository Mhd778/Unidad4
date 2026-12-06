//1. Mostrar el numero de países que hay en la lista.
export function mostrarNumero(paises) {
  alert("Numero de paises: " + paises.length);
}

//2. Mostrar todos los elemntos de la lista.
export function mostrarPaises(paises) {
  alert("Paises: " + paises.join(", "));
}

//3. Mostrar los elemntos en sentido inverso
export function mostrarInverso(paises) {
  alert("Paises en orden  inverso: " + paises.reverse().join(", "));
}

//4. Mostrar los elemntos ordenados alfabeticamente
export function mostrarOrdenados(paises) {
  alert("Paises ordenados alfabeticamente: " + paises.sort().join(", "));
}

//5. añadir elementeo al principio
export function anadirPrincipio(paises) {
  let pais = prompt("Introduce el pais que quieres añadir al principio: ");

  if (pais !== null && pais.trim() !== "") {
    paises.unshift(pais);
    alert("pais añadido al principio: " + paises.join(", "));
  }
}

//6. añadir elemento al final
export function anadirFinal(paises) {
  let pais = prompt("Introduce el pais que quieres añadir al final: ");

  if (pais !== null && pais.trim() !== "") {
    paises.push(pais);
    alert("Pais añadido al final: " + paises.join(", "));
  }
}

//7. eliminar elemento del principio
export function borrarPrincipio(paises) {
  if (paises.length > 0) {
    paises.shift();
    alert("Pais eliminado al principio: " + paises.join(", "));
  }
}

//8. borrar elemento del final
export function borrarFinal(paises) {
  if (paises.length > 0) {
    paises.pop();
    alert("Pais eliminado al final: " + paises.join(", "));
  }
}

//9. Consultar paises por posicion
export function consultarPosicion(paises) {
  let posicion = prompt(
    "Introduce la posicion del pais que quieres consultar: ",
  );

  if (posicion === null || posicion.trim() === "") {
    alert("No se ha introducido ninguna posicion.");
    return;
  }
  posicion = Number(posicion);
  if (Number.isInteger(posicion) && posicion >= 0 && posicion < paises.length) {
    alert("Pais en la posicion " + posicion + ": " + paises[posicion]);
  } else {
    alert("La posicion introducida no es valida.");
  }
}

//10. Consultar paises por nombre
export function consultarNombre(paises) {
  let pais = prompt("Introduce el nombre del pais que quieres consultar: ");

  if (pais !== null && pais.trim() !== "") {
    let indice = paises.indexOf(pais.trim());

    if (indice !== -1) {
      alert("Pais encontrado en la posicion " + pais + ": " + indice);
    } else {
      alert("El pais introducido no se encuentra en la lista.");
    }
  } else {
    alert("No se ha introducido ningun pais.");
  }
}
