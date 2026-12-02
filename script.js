
/* ==========================================
   JOSEPH JOEL GUDA
   PROFESSIONAL PORTFOLIO INTERACTIONS
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu after selecting a navigation link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });

        // Close menu when Escape is pressed
        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                navLinks.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            }

        });

    }


    // ======================================
    // 2. PROJECT FILTER SYSTEM
    // ======================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            // Update active filter button
            filterButtons.forEach(item => {

                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Display matching projects
            projectCards.forEach(card => {

                const category = card.dataset.category;

                const shouldDisplay =
                    selectedFilter === "all" ||
                    category === selectedFilter;

                card.classList.toggle("hidden", !shouldDisplay);

            });

        });

    });


    // ======================================
    // 3. AUTOMATIC COPYRIGHT YEAR
    // ======================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // ======================================
    // 4. CLOSE MOBILE MENU WHEN CLICKING
    // OUTSIDE THE NAVIGATION
    // ======================================

    document.addEventListener("click", event => {

        if (
            menuToggle &&
            navLinks &&
            navLinks.classList.contains("open") &&
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        }

    });

});
