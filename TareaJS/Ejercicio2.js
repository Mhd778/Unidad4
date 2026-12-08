function buscarDNI() {
  // Letras utilizadas para calcular la letra del DNI
  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

  // Pedimos la letra al usuario
  let letraUsuario = document.getElementById("letra").value.toUpperCase();

  // Comprobamos que sea una letra válida
  if (!/^[A-Z]$/.test(letraUsuario)) {
    alert("Introduce una letra de la A a la Z");
    return;
  }

  // Creamos un array vacío
  let dnis = [];

  // Recorremos los números del 001 al 999
  for (let i = 1; i <= 999; i++) {
    // Calculamos la letra correspondiente al DNI
    let letraDNI = letras[i % 23];

    // Comprobamos si coincide con la letra introducida
    if (letraDNI === letraUsuario) {
      // Añadimos el DNI al array
      dnis.push(i.toString().padStart(3, "0"));
    }
  }

  // Mostramos el resultado
  document.getElementById("resultado").innerHTML =
    "La letra " +
    letraUsuario +
    " aparece en " +
    dnis.length +
    " DNIs.<br><br>" +
    "Listado de DNIs:<br>" +
    dnis.join(", ");
}
