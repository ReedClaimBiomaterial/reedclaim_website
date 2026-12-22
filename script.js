
// ReedClaim Biomaterials
// Website navigation and sidebar functionality

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("menu-button");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    const closeButton = document.getElementById("close-button");

    // Make sure all required elements exist
    if (!menuButton || !sidebar || !overlay || !closeButton) {
        return;
    }

    // Open the navigation menu
    function openMenu() {
        sidebar.classList.add("open");
        overlay.classList.add("active");

        sidebar.setAttribute("aria-hidden", "false");
        menuButton.setAttribute("aria-expanded", "true");

        document.body.classList.add("menu-open");
    }

    // Close the navigation menu
    function closeMenu() {
        sidebar.classList.remove("open");
        overlay.classList.remove("active");

        sidebar.setAttribute("aria-hidden", "true");
        menuButton.setAttribute("aria-expanded", "false");

        document.body.classList.remove("menu-open");
    }

    // Open menu when hamburger button is clicked
    menuButton.addEventListener("click", openMenu);

    // Close menu when X button is clicked
    closeButton.addEventListener("click", closeMenu);

    // Close menu when the dark overlay is clicked
    overlay.addEventListener("click", closeMenu);

    // Close menu when Escape key is pressed
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Close menu after selecting a navigation link
    const navigationLinks = sidebar.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

});
