/* Menu mobile acessível e ano automático do rodapé. */
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
    navLinks.classList.toggle("is-open", !isExpanded);
  });

  // Fecha o menu após selecionar uma seção, especialmente útil no celular.
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      navLinks.classList.remove("is-open");
    });
  });

  // Fecha o menu com Escape e devolve o foco ao botão.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      navLinks.classList.remove("is-open");
      menuButton.focus();
    }
  });
}

// Atualiza o ano sem precisar editar o HTML a cada virada de ano.
const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
