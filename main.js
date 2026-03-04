function verificarIngreso(){
  const NOMBRE = "Maryamcita";
  const CLAVE = "Coquito90";
  let contadorCagadas = 0;
  while (contadorCagadas < 3) {
    let nombreUsuario = prompt("Escribe tu nombre de usuario plis");
    let claveIngresada = prompt("Escribe tu clave de acceso plis");
    if (nombreUsuario === NOMBRE && claveIngresada === CLAVE) {
      console.log("Bienvenido parce")
      break;
    } else {
      contadorCagadas++; 
      console.log(`Credenciales incorrectas. Intento ${contadorCagadas} de 3`) 
    }
  }
  if (contadorCagadas===3) {
    console.log("Acceso denegado. Ha excedido el número de intentos permitidos.")
  }
}
verificarIngreso()
