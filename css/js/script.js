document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    if (!form) return;

    form.addEventListener("submit", function (event) {
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");

        // Remove previous error messages
        document.querySelectorAll(".error-message").forEach(error => error.remove());

        let isValid = true;

        function showError(input, messageText) {
            const error = document.createElement("p");
            error.className = "error-message";
            error.style.color = "red";
            error.setAttribute("role", "alert");
            error.textContent = messageText;

            input.insertAdjacentElement("afterend", error);
            input.setAttribute("aria-invalid", "true");

            if (isValid) {
                input.focus();
            }

            isValid = false;
        }

        // Name validation
        if (name.value.trim() === "") {
            showError(name, "Please enter your full name.");
        } else {
            name.removeAttribute("aria-invalid");
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            showError(email, "Please enter a valid email address.");
        } else {
            email.removeAttribute("aria-invalid");
        }

        // Message validation
        if (message.value.trim() === "") {
            showError(message, "Please enter your message.");
        } else {
            message.removeAttribute("aria-invalid");
        }

        if (!isValid) {
            event.preventDefault();
        }
    });
});