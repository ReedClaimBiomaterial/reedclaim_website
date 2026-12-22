
// ========================================
// REEDCLAIM BIOMATERIALS
// Sidebar Navigation
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("menu-button");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    const closeButton = document.getElementById("close-button");

    // Stop if the navigation elements are missing.
    if (!menuButton || !sidebar || !overlay || !closeButton) {
        return;
    }

    // Open the sidebar.
    function openMenu() {
        sidebar.classList.add("open");
        overlay.classList.add("active");

        sidebar.setAttribute("aria-hidden", "false");
        menuButton.setAttribute("aria-expanded", "true");

        document.body.classList.add("menu-open");
    }

    // Close the sidebar.
    function closeMenu() {
        sidebar.classList.remove("open");
        overlay.classList.remove("active");

        sidebar.setAttribute("aria-hidden", "true");
        menuButton.setAttribute("aria-expanded", "false");

        document.body.classList.remove("menu-open");
    }

    // Hamburger button.
    menuButton.addEventListener("click", openMenu);

    // X button.
    closeButton.addEventListener("click", closeMenu);

    // Click outside the sidebar.
    overlay.addEventListener("click", closeMenu);

    // Escape key.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Close after selecting a navigation link.
    const navigationLinks = sidebar.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

});
