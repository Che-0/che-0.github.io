const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Menú móvil
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Cerrar menú al seleccionar una sección
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Filtro de proyectos por categoría
const filterButtons = document.querySelectorAll("#project-filters .filter-btn");
const projectCards = document.querySelectorAll("#projects-grid .project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        projectCards.forEach(card => {
            const categories = card.dataset.category.split(" ");
            const shouldShow = selectedFilter === "all" || categories.includes(selectedFilter);
            card.classList.toggle("hidden", !shouldShow);
        });
    });
});

// Año automático
document.getElementById("year").textContent = new Date().getFullYear();
