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
