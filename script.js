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
