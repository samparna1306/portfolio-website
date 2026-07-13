document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       CONTACT FORM VALIDATION
    ========================== */

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function(event){

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const message = document.getElementById("message");

            document.querySelectorAll(".error-message").forEach(error => error.remove());

            let isValid = true;

            function showError(input, messageText){

                const error = document.createElement("p");

                error.className = "error-message";
                error.style.color = "red";
                error.setAttribute("role","alert");
                error.textContent = messageText;

                input.insertAdjacentElement("afterend",error);
                input.setAttribute("aria-invalid","true");

                if(isValid){
                    input.focus();
                }

                isValid = false;
            }

            // Name validation
            if(name.value.trim()===""){
                showError(name,"Please enter your full name.");
            }else{
                name.removeAttribute("aria-invalid");
            }

            // Email validation
            const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if(!emailPattern.test(email.value.trim())){
                showError(email,"Please enter a valid email address.");
            }else{
                email.removeAttribute("aria-invalid");
            }

            // Message validation
            if(message.value.trim()===""){
                showError(message,"Please enter your message.");
            }else{
                message.removeAttribute("aria-invalid");
            }

            if(!isValid){
                event.preventDefault();
            }

        });

    }

    /* ==========================
       DARK MODE
    ========================== */

    const themeButton = document.getElementById("themeBtn");

    if(themeButton){

        themeButton.addEventListener("click",()=>{

            document.body.classList.toggle("dark-theme");

            if(document.body.classList.contains("dark-theme")){
                themeButton.textContent="☀️";
            }else{
                themeButton.textContent="🌙";
            }

        });

    }

    /* ==========================
       ACTIVE NAVIGATION LINK
    ========================== */

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll("nav a").forEach(link=>{

        const linkPage = link.getAttribute("href");

        if(linkPage===currentPage){

            link.style.fontWeight="bold";
            link.style.textDecoration="underline";

        }

    });

    /* ==========================
       SMOOTH SCROLL
    ========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            e.preventDefault();

            const target=document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({
                    behavior:"smooth"
                });

            }

        });

    });

});