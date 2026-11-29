(function () {
    "use strict";

    function fecharDropdowns(exceto) {
        document.querySelectorAll(".filtro-dropdown").forEach(function (container) {
            if (container === exceto) return;
            var botao = container.querySelector(".btn-dropdown");
            var menu = container.querySelector(".dropdown-menu");
            if (!botao || !menu) return;
            botao.classList.remove("ativo");
            botao.setAttribute("aria-expanded", "false");
            menu.classList.remove("ativo");
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            document.body.classList.add("motion-ready");
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                });
            }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
            document.querySelectorAll(".reveal").forEach(function (element) {
                observer.observe(element);
            });
        } else {
            document.querySelectorAll(".reveal").forEach(function (element) {
                element.classList.add("active");
            });
        }

        document.querySelectorAll(".filtro-dropdown").forEach(function (container) {
            var botao = container.querySelector(".btn-dropdown");
            var menu = container.querySelector(".dropdown-menu");
            if (!botao || !menu) return;

            botao.setAttribute("aria-haspopup", "true");
            botao.setAttribute("aria-expanded", "false");
            botao.addEventListener("click", function () {
                var abrir = !menu.classList.contains("ativo");
                fecharDropdowns(container);
                menu.classList.toggle("ativo", abrir);
                botao.classList.toggle("ativo", abrir);
                botao.setAttribute("aria-expanded", String(abrir));
            });

            menu.querySelectorAll(".dropdown-item").forEach(function (item) {
                item.addEventListener("click", function () {
                    menu.querySelectorAll(".dropdown-item").forEach(function (option) {
                        option.classList.toggle("selecionado", option === item);
                    });
                    menu.classList.remove("ativo");
                    botao.classList.remove("ativo");
                    botao.setAttribute("aria-expanded", "false");
                    botao.focus();
                });
            });
        });

        document.addEventListener("click", function (event) {
            if (!event.target.closest(".filtro-dropdown")) fecharDropdowns();
        });

        document.addEventListener("keydown", function (event) {
            if (event.key !== "Escape") return;
            var aberto = document.querySelector(".filtro-dropdown .dropdown-menu.ativo");
            if (!aberto) return;
            var container = aberto.closest(".filtro-dropdown");
            fecharDropdowns();
            var botao = container && container.querySelector(".btn-dropdown");
            if (botao) botao.focus();
        });

        document.querySelectorAll(".flashlight-card").forEach(function (card) {
            card.addEventListener("pointermove", function (event) {
                var bounds = card.getBoundingClientRect();
                card.style.setProperty("--mouse-x", (event.clientX - bounds.left) + "px");
                card.style.setProperty("--mouse-y", (event.clientY - bounds.top) + "px");
            });
        });
    });
})();
