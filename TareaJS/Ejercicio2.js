// Array con las letras del DNI español
const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

// Pedimos una letra al usuario
let letra = prompt("Introduce una letra de la A a la Z:");

// Convertimos la letra a mayúscula
letra = letra.toUpperCase();

// Array donde guardaremos los DNIs encontrados
let dnis = [];

// Comprobamos que se ha introducido una letra válida
if (/^[A-Z]$/.test(letra)) {
  // Recorremos los números desde 001 hasta 999
  for (let i = 1; i <= 999; i++) {
    // Calculamos la letra correspondiente al DNI
    let letraDNI = letras[i % 23];

    // Comprobamos si coincide con la letra introducida
    if (letraDNI === letra) {
      // Añadimos el DNI al array con formato de tres cifras
      let dni = i.toString().padStart(3, "0") + letra;

      dnis.push(dni);
    }
  }

  // Mostramos los resultados
  alert(
    "La letra " +
      letra +
      " aparece en " +
      dnis.length +
      " DNIs.\n\n" +
      "Listado de DNIs:\n" +
      dnis.join(", "),
  );
} else {
  alert("Debes introducir una única letra de la A a la Z.");
}
