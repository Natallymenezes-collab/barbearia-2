
// MENU DO CELULAR

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

        const aberto = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", aberto);
                menuToggle.textContent = aberto ? "✕" : "☰";
                });

                // FECHAR MENU AO CLICAR EM UM LINK

                document.querySelectorAll(".nav-links a").forEach(link => {
                    link.addEventListener("click", () => {
                            navLinks.classList.remove("active");
                                    menuToggle.textContent = "☰";
                                            menuToggle.setAttribute("aria-expanded", "false");
                                                });
                                                });

                                                // ATUALIZAR ANO AUTOMATICAMENTE

                                                document.getElementById("year").textContent =
                                                    new Date().getFullYear();
                                                    