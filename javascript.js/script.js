


document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    // Create a message area
    const result = document.createElement("div");
    result.style.color = "white";
    result.style.padding = "15px";
    result.style.margin = "15px 0";
    result.style.borderRadius = "5px";
    result.style.fontSize = "16px";
    result.style.display = "none";

    form.prepend(result);

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const inputs = form.querySelectorAll("input");

        const name = inputs[0].value.trim();
        const fatherName = inputs[1].value.trim();
        const email = inputs[2].value.trim();
        const message = form.querySelector("textarea").value.trim();

        let errors = [];

        // Validate name
        if (name === "") {
            errors.push("Your name is required.");
        } else if (!/^[a-zA-Z\s]+$/.test(name)) {
            errors.push("Your name must contain letters only.");
        }

        // Validate father name
        if (fatherName === "") {
            errors.push("Your father name is required.");
        } else if (!/^[a-zA-Z\s]+$/.test(fatherName)) {
            errors.push("Father name must contain letters only.");
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            errors.push("Please enter your email.");
        } else if (!emailPattern.test(email)) {
            errors.push("Please enter a valid email address.");
        }

        // Validate message
        if (message === "") {
            errors.push("Please enter your message.");
        } else if (message.length < 10) {
            errors.push("Message must contain at least 10 characters.");
        }

        // Display errors
        result.style.display = "block";

        if (errors.length > 0) {

            result.style.backgroundColor = "#dc3545";

            result.innerHTML =
                "<strong>Please correct the following errors:</strong><br><br>" +
                errors.map(error => "• " + error).join("<br>");

        } else {

            result.style.backgroundColor = "#198754";

            result.innerHTML =
                "<strong>Success!</strong><br>" +
                "your  message is successfully  deliverd .";

            form.reset();

        }

    });

});


































