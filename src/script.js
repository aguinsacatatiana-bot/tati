// Botón principal - Solicitar servicio
const botonServicio = document.querySelector(".hero button");
botonServicio.addEventListener("click", () => {
  alert("¡Gracias por tu interés! Pronto nos pondremos en contacto contigo 😊");
});

// Botones "Ver más" de servicios
const botonesServicios = document.querySelectorAll(".card button");

botonesServicios.forEach((boton) => {
  boton.addEventListener("click", () => {
    alert("Este servicio incluye personal capacitado y productos de calidad 🧼✨");
  });
});

// Botón de contacto
const botonContacto = document.querySelector(".contacto button");
botonContacto.addEventListener("click", () => {
  alert(
    "📞 Contáctanos al 099 999 9999\n📧 Correo: limpioplus@email.com\n¡Estamos listos para ayudarte!"
  );
});

// Mensaje al reproducir el video
const video = document.querySelector("video");
video.addEventListener("play", () => {
  console.log("El video de presentación se está reproduciendo");
});

