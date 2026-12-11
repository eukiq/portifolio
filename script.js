/* ============================
   CARROSSEL DE PROJETOS
============================ */

// Elementos
const projectsCarousel = document.querySelector(".projects-carousel");
const projectsGrid = document.querySelector(".projects-grid");

const projectsPrev = document.querySelector("#projects-prev");
const projectsNext = document.querySelector("#projects-next");

// Verifica se os elementos existem
if (projectsCarousel && projectsGrid && projectsPrev && projectsNext) {
  // Calcula a distância de movimentação
  function getProjectScrollAmount() {
    const card = projectsGrid.querySelector(".project-card");

    const cardWidth = card.offsetWidth;
    const gap = parseFloat(getComputedStyle(projectsGrid).gap) || 0;

    return cardWidth + gap;
  }

  // Voltar projetos
  projectsPrev.addEventListener("click", () => {
    projectsCarousel.scrollBy({
      left: -getProjectScrollAmount(),
      behavior: "smooth",
    });
  });

  // Avançar projetos
  projectsNext.addEventListener("click", () => {
    projectsCarousel.scrollBy({
      left: getProjectScrollAmount(),
      behavior: "smooth",
    });
  });
}

// ============================
// ANIMAÇÃO DOS PROJETOS
// ============================

const projectCardsReveal = document.querySelectorAll(".project-card");

// Verifica suporte ao IntersectionObserver
const supportsObserver = "IntersectionObserver" in window;

// Verifica preferência por movimento reduzido
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

// Só ativa a animação se for possível utilizá-la
if (supportsObserver && !prefersReducedMotion) {
  const projectObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  // Ativa a classe somente quando o observador está pronto
  document.body.classList.add("js-reveal");

  projectCardsReveal.forEach((card) => {
    projectObserver.observe(card);
  });
}
