document.addEventListener("DOMContentLoaded", function () {
    // ===== Dark Mode Toggle =====
    const toggleBtn = document.querySelector(".dark-toggle");
    const body = document.body;

    // Load saved theme
    if(localStorage.getItem("theme") === "dark"){
        body.classList.add("dark-mode");
        toggleBtn.innerText = "☀";
    }

    toggleBtn.addEventListener("click", function(){
        body.classList.toggle("dark-mode");
        if(body.classList.contains("dark-mode")){
            toggleBtn.innerText = "☀";
            localStorage.setItem("theme","dark");
        } else {
            toggleBtn.innerText = "🌙";
            localStorage.setItem("theme","light");
        }
    });

    // ===== Contact Form Validation =====
    const form = document.getElementById("contactForm");
    if(form){
        form.addEventListener("submit", function(e){
            e.preventDefault();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if(!email || !message){
                alert("Please fill in all fields!");
                return;
            }

            // Simple email regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailRegex.test(email)){
                alert("Please enter a valid email!");
                return;
            }

            alert("Message sent successfully!");
            form.reset();
        });
    }
});
