
const contactForm = document.getElementById("contactForm");


const nameInput = document.getElementById("name");
const fatherInput = document.getElementById("fatherName");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let isValid = true;


    document.querySelectorAll(".error").forEach(function(error) {
        error.textContent = "";
    });

    document.getElementById("successMessage").textContent = "";

  
    const name = nameInput.value.trim();

    if (name === "") {
        document.getElementById("nameError").textContent =
            "Please enter your name.";
        isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        document.getElementById("nameError").textContent =
            "Name should contain letters only.";
        isValid = false;
    }

    
    const fatherName = fatherInput.value.trim();

    if (fatherName === "") {
        document.getElementById("fatherError").textContent =
            "Please enter your father name.";
        isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(fatherName)) {
        document.getElementById("fatherError").textContent =
            "Father name should contain letters only.";
        isValid = false;
    }

   
    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        document.getElementById("emailError").textContent =
            "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent =
            "Please enter a valid email address.";
        isValid = false;
    }

    
    const message = messageInput.value.trim();

    if (message === "") {
        document.getElementById("messageError").textContent =
            "Please enter your message.";
        isValid = false;
    } else if (message.length < 10) {
        document.getElementById("messageError").textContent =
            "Message must contain at least 10 characters.";
        isValid = false;
    }

   
    if (isValid) {

        document.getElementById("successMessage").textContent =
            "Your form has been validated successfully!";

        contactForm.reset();

    }

});
