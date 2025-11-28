// === Mostrar secciones (ACCESIBLE PARA TODO EL SCRIPT) ===
function mostrarSeccion(idSeccion) {
  const nav = document.querySelector("nav");
  const sections = document.querySelectorAll("main section");
  const btnVolver = document.getElementById("btn-volver-inicio");
  const body = document.body;

  sections.forEach((s) => s.classList.remove("active"));
  const seccion = document.getElementById(idSeccion);
  if (!seccion) return;

  seccion.classList.add("active");
  seccion.scrollIntoView({ behavior: "smooth" });

  nav.style.display = "none";
  btnVolver.style.display = "block";
  body.classList.remove("solo-habilidades");
}

// ============================================
// TODO EL RESTO DEL CÓDIGO
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const navLinks = document.querySelectorAll(".nav-menu a");
  const sections = document.querySelectorAll("main section");
  const btnVolver = document.getElementById("btn-volver-inicio");
  const botonModo = document.getElementById("modo-oscuro-toggle");
  const iconoModo = document.getElementById("icono-modo");
  const body = document.body;

  // === Navegación ===
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("data-section");
      mostrarSeccion(targetId);
    });
  });

  // === Botón volver al inicio ===
  btnVolver.addEventListener("click", () => {
    sections.forEach((s) => s.classList.remove("active"));
    document.getElementById("inicio").classList.add("active");

    nav.style.display = "flex";
    btnVolver.style.display = "none";

    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // === Modo oscuro ===
  if (localStorage.getItem("modo") === "oscuro") {
    body.classList.add("dark-mode");
    iconoModo.style.transform = "rotate(180deg)";
  }

  botonModo.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    iconoModo.style.transform = body.classList.contains("dark-mode")
      ? "rotate(180deg)"
      : "rotate(0deg)";
    localStorage.setItem("modo", body.classList.contains("dark-mode") ? "oscuro" : "claro");
  });

  // === Formulario contacto ===
  const formulario = document.getElementById("form-contacto");
  const mensajeExito = document.getElementById("mensaje-exito");
  const mensajeError = document.getElementById("mensaje-error");

  if (formulario) {
    formulario.addEventListener("submit", (e) => {
      e.preventDefault();

      // Simular envío con pequeña demora
      setTimeout(() => {
        const falloExterno = Math.random() < 0.2; // 20% de probabilidad de fallo externo

        if (falloExterno) {
          // Mostrar error
          if (mensajeError) {
            mensajeError.style.display = "block";
            mensajeError.textContent = "Error al enviar, inténtalo más tarde";
            setTimeout(() => {
              mensajeError.style.display = "none";
            }, 4000);
          }
        } else {
          // Mostrar éxito
          if (mensajeExito) {
            mensajeExito.style.display = "block";
            mensajeExito.textContent = "Enviado con éxito";
            setTimeout(() => {
              mensajeExito.style.display = "none";
            }, 3000);
          }
          formulario.reset();
        }
      }, 1000); // Simula 1s de envío
    });
  }
});

// === Animaciones de tarjetas ===
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animar-tarjeta");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const tarjetas = document.querySelectorAll("#habilidades .tarjeta");
  tarjetas.forEach(t => observer.observe(t));
});

// === Botones inicio ===
document.querySelectorAll(".btn-inicio").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-section");
    mostrarSeccion(targetId);
  });
});

const seccionesBloqueadas = document.querySelectorAll('#contacto, #series');

seccionesBloqueadas.forEach(sec => {
  sec.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
  sec.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
});
