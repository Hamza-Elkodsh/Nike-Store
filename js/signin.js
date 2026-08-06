const form = document.querySelector(".form");
const toast = document.createElement("div");
toast.id = "toast";
document.body.appendChild(toast);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = document.querySelectorAll(".form .input");
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const password = inputs[2].value.trim();

    if (name === "" || email === "" || password === "") {
        showToast("⚠️ Please fill in all fields!", true);
        return;
    }
    
    showToast("✅ Account created successfully!", false);

    setTimeout(function () {
        window.location.href = "../index.html";
    }, 1200);
});

function showToast(text, isError) {
    const message = document.createElement("div");
    message.className = "toast";
    message.innerHTML = text;

    if (isError) {
        message.style.borderLeft = "5px solid red";
    }

    toast.appendChild(message);

    setTimeout(() => {
        message.classList.add("show");
    }, 100);

    setTimeout(() => {
        message.classList.remove("show");
        setTimeout(() => message.remove(), 400);
    }, 1000);
}