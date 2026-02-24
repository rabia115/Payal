const filterButtons = document.querySelectorAll(".filterBtn");
const productCards = document.querySelectorAll(".productCard");

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        const filterValue = this.getAttribute("data-filter");

        productCards.forEach(card => {

            const category = card.getAttribute("data-category");

            if (filterValue === "All") {
                card.style.display = "block";
            }
            else if (category === filterValue) {
                card.style.display = "block";
            }
            else {
                card.style.display = "none";
            }

        });

        // Active button highlight
        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

    });
});

const form = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        messageBox.style.color = "red";
        messageBox.innerText = "Please fill all fields!";
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(emailPattern)) {
        messageBox.style.color = "red";
        messageBox.innerText = "Enter a valid email address!";
        return;
    }
    form.reset();
});