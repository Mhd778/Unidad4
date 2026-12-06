// 1. Mostrar el numero de elementos

function mostrarNumero(array) {
  alert("Numero de elementos: " + array.length);
}

// 2. Mostrar los elementos al reves

function mostrarInverso(array) {
  return [...array].reverse();
}

// 3. Mostrar los elementos ordenados alfabeticamente

function mostrarOrdenados(array) {
  return [...array].sort(function (a, b) {
    return a.nombre.localeCompare(b.nombre);
  });
}

// 4. Anadir un elemento al principio

function anadirPrincipio(array, elemento) {
  array.unshift(elemento);
}

// 5. Anadir un elemento al final

function anadirFinal(array, elemento) {
  array.push(elemento);
}

// 6. Borrar el primer elemento

function borrarPrincipio(array) {
  return array.shift();
}

// 7. Borrar el ultimo elemento

function borrarFinal(array) {
  return array.pop();
}

// 8. Consultar por posicion

function consultarPosicion(array, posicion) {
  return array[posicion];
}

// 9. Consultar por nombre

function consultarNombre(array, nombre) {
  return array.find(function (elemento) {
    return elemento.nombre.toLowerCase() == nombre.toLowerCase();
  });
}
