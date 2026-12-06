class Disco {
  constructor(
    nombre,
    grupo,
    anio,
    tipo,
    localizacion = 0,
    prestado = false,
    caratula = "imagen.png",
  ) {
    this.nombre = nombre;
    this.grupo = grupo;
    this.anio = anio;
    this.tipo = tipo;
    this.localizacion = localizacion;
    this.prestado = prestado;
    this.caratula = caratula;
  }

  // Cambiar la localizacion del disco

  cambiarLocalizacion(nuevaLocalizacion) {
    this.localizacion = nuevaLocalizacion;
  }

  // Cambiar el estado de prestamo

  cambiarPrestado() {
    this.prestado = !this.prestado;
  }

  // Mostrar toda la informacion del disco

  mostrarInformacion() {
    return (
      "Nombre: " +
      this.nombre +
      "\nGrupo: " +
      this.grupo +
      "\nAño: " +
      this.anio +
      "\nTipo: " +
      this.tipo +
      "\nLocalizacion: " +
      this.localizacion +
      "\nPrestado: " +
      this.prestado +
      "\nCaratula: " +
      this.caratula
    );
  }
}

// Creamos un array vacio

let discos = [];
