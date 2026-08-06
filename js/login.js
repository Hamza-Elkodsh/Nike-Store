const form = document.getElementById("loginForm");
const toast = document.getElementById("toast");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let email = document.getElementById("email_field").value;
    let password = document.getElementById("password_field").value;

    let message = document.createElement("div");
    message.className = "toast";

    if(email === "Hamza@gmail.com" && password === "1234"){

        message.innerHTML = "✅ Logged in successfully!";
        toast.appendChild(message);

        setTimeout(function(){
            message.classList.add("show");
        }, 100);

        setTimeout(function(){
            message.classList.remove("show");
            setTimeout(() => message.remove(), 400); 
        }, 1000);

        setTimeout(function(){
            window.location.href = "../index.html";
        }, 1200);

    } else {

        message.innerHTML = "❌ Wrong Email or Password!";
        message.style.borderLeft = "5px solid red";

        toast.appendChild(message);

        setTimeout(function(){
            message.classList.add("show");
        }, 100);

        setTimeout(function(){
            message.classList.remove("show");
            setTimeout(() => message.remove(), 400);
        }, 1000);
    }

});