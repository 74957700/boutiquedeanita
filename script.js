// Scroll suave hacia la sección de productos
document.getElementById("hero-btn").addEventListener("click", () => {
  document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
});

// Confirmación del formulario
document.getElementById("enviar-btn").addEventListener("click", () => {
  const estado = document.getElementById("estado-envio");
  estado.textContent = "✅ ¡Gracias por contactarnos! Te responderemos pronto.";
  estado.style.color = "green";

  document.querySelector(".contact-form input").value = "";
  document.querySelector(".contact-form textarea").value = "";
});
// Pausar otros videos cuando uno se reproduce
const videos = document.querySelectorAll("video");

videos.forEach(video => {
  video.addEventListener("play", () => {
    videos.forEach(v => {
      if (v !== video) v.pause();
    });
  });
});
