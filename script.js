// Show or hide the navigation menu on small screens.
function toggleMenu() {
    const menu = document.getElementById("nav-menu");
    const menuButton = document.getElementById("menu-toggle");

    menu.classList.toggle("menu-open");

    // Keep the button's accessibility state in sync with the menu.
    const isOpen = menu.classList.contains("menu-open");
    menuButton.setAttribute("aria-expanded", isOpen);
}

// Add smooth scrolling to every navigation link.
const navigationLinks = document.querySelectorAll('nav a[href^="#"]');

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

        // Close the mobile menu after choosing a link.
        const menu = document.getElementById("nav-menu");
        if (menu.classList.contains("menu-open")) {
            toggleMenu();
        }
    });
});

// Filter project cards by the selected category.
function filterProjects(category) {
    const projects = document.querySelectorAll("#projects article");

    projects.forEach(function (project) {
        const projectCategory = project.getAttribute("data-category");

        if (category === "all" || category === projectCategory) {
            project.hidden = false;
        } else {
            project.hidden = true;
        }
    });
}

// Open the clicked project image in a larger lightbox.
function openLightbox(imageButton) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const clickedImage = imageButton.querySelector("img");

    lightboxImage.src = clickedImage.src;
    lightboxImage.alt = clickedImage.alt;
    lightbox.classList.add("lightbox-open");
    lightbox.setAttribute("aria-hidden", "false");

    document.getElementById("lightbox-close").focus();
}

// Close the lightbox and hide it from screen readers.
function closeLightbox() {
    const lightbox = document.getElementById("lightbox");

    lightbox.classList.remove("lightbox-open");
    lightbox.setAttribute("aria-hidden", "true");
}

// Allow keyboard users to close the lightbox with the Escape key.
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

// Validate the contact form when it is submitted.
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const successMessage = document.getElementById("form-success");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let isValid = true;

    // Clear any previous success message.
    successMessage.textContent = "";

    // Check that the name is not empty.
    if (name === "") {
        showError(nameInput, "name-error", "Please enter your name.");
        isValid = false;
    } else {
        clearError(nameInput, "name-error");
    }

    // Check that the email has a simple valid format.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError(emailInput, "email-error", "Please enter a valid email address.");
        isValid = false;
    } else {
        clearError(emailInput, "email-error");
    }

    // Check that the message is not empty.
    if (message === "") {
        showError(messageInput, "message-error", "Please enter a message.");
        isValid = false;
    } else {
        clearError(messageInput, "message-error");
    }

    // Show success only when every field is valid.
    if (isValid) {
        successMessage.textContent = "Thank you! Your message has been submitted.";
        contactForm.reset();
    }
});

// Show an error message below an invalid field.
function showError(input, errorId, message) {
    const errorMessage = document.getElementById(errorId);

    errorMessage.textContent = message;
    input.classList.add("input-error");
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", errorId);
}

// Remove an error message when a field becomes valid.
function clearError(input, errorId) {
    const errorMessage = document.getElementById(errorId);

    errorMessage.textContent = "";
    input.classList.remove("input-error");
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
}