document.addEventListener("DOMContentLoaded", () => {
    /* -------------------------------------------------------
       1. AÑO DINÁMICO EN FOOTER
       ------------------------------------------------------- */
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* -------------------------------------------------------
       2. HEADER STICKY + BARRA DE PROGRESO DE LECTURA
       ------------------------------------------------------- */
    const header = document.getElementById("header");
    const scrollProgress = document.getElementById("scrollProgress");

    const handleScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${scrollPercent}%`;
        }

        if (header) {
            header.classList.toggle("scrolled", scrollTop > 50);
        }

        updateActiveNavLink();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    /* -------------------------------------------------------
       3. MENÚ MÓVIL RESPONSIVO
       ------------------------------------------------------- */
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    /* -------------------------------------------------------
       4. RESALTADO DE ENLACE ACTIVO SEGÚN SECCIÓN VISIBLE
       ------------------------------------------------------- */
    const sections = document.querySelectorAll("section[id]");

    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 180;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    /* -------------------------------------------------------
     5. ANIMACIONES AL HACER SCROLL (CON RESPALDO VISIBLE)
     ------------------------------------------------------- */
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        document.documentElement.classList.add("js-enabled");

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.05 }
        );

        revealElements.forEach((el) => revealObserver.observe(el));

        // Respaldo de seguridad: fuerza visibilidad tras 800ms
        setTimeout(() => {
            revealElements.forEach((el) => el.classList.add("visible"));
        }, 800);
    }

    revealElements.forEach((el) => revealObserver.observe(el));

    /* -------------------------------------------------------
       6. CONTADORES ANIMADOS EN EL HERO
       ------------------------------------------------------- */
    const counters = document.querySelectorAll(".metric-number[data-target]");

    counters.forEach((counter) => {
        const target = Number(counter.getAttribute("data-target"));
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 45));

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = current;
            }
        }, 30);
    });

    /* -------------------------------------------------------
       7. FILTROS INTERACTIVOS DE PORTAFOLIO
       ------------------------------------------------------- */
    const filterBtns = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const category = btn.getAttribute("data-filter");

            galleryItems.forEach((item) => {
                const itemCategory = item.getAttribute("data-category");
                if (category === "all" || itemCategory === category) {
                    item.classList.remove("hidden");
                } else {
                    item.classList.add("hidden");
                }
            });
        });
    });

    /* -------------------------------------------------------
       8. LIGHTBOX DE GALERÍA
       ------------------------------------------------------- */
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxLocation = document.getElementById("lightboxLocation");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const lightboxClose = document.getElementById("lightboxClose");

    galleryItems.forEach((item) => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxTitle.textContent = item.getAttribute("data-title") || "";
            lightboxLocation.textContent = item.getAttribute("data-location") || "";
            lightboxDesc.textContent = item.getAttribute("data-desc") || "";

            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("open")) {
            closeLightbox();
        }
    });

    /* -------------------------------------------------------
       9. VALIDACIÓN Y ENVÍO DE FORMULARIO DE COTIZACIÓN
       ------------------------------------------------------- */
    const quoteForm = document.getElementById("quoteForm");
    const formFeedback = document.getElementById("formFeedback");

    if (quoteForm) {
        quoteForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const telefono = document.getElementById("telefono").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const servicio = document.getElementById("servicio").value;
            const mensaje = document.getElementById("mensaje").value.trim();

            if (!nombre || !telefono || !correo || !servicio || !mensaje) {
                formFeedback.className = "form-feedback error";
                formFeedback.textContent = "Por favor completa todos los campos obligatorios marcados con *.";
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(correo)) {
                formFeedback.className = "form-feedback error";
                formFeedback.textContent = "Ingresa un correo electrónico válido.";
                return;
            }

            formFeedback.className = "form-feedback success";
            formFeedback.textContent = `Gracias, ${nombre}. Hemos recibido tu solicitud para "${servicio}". El equipo de Enrique Solá Arquitectos (Torre Natyvo, Puebla) se pondrá en contacto contigo a la brevedad.`;
            quoteForm.reset();
        });
    }
});