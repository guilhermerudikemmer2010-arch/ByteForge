// ByteForge — interações simples da página
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Evita que links internos apontem para um elemento inexistente.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) event.preventDefault();
  });
});