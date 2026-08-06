// The Header Section 

const searchIcon = document.getElementById("searchIcon");
const searchBox = document.getElementById("searchBox");

searchIcon.onclick = function () {
    if (searchBox.style.display === "block") {
        searchBox.style.display = "none";
    } else {
        searchBox.style.display = "block";
        searchBox.focus();
    }
};


// The Home Section
const image_home_color = [
    {
        shoeImage: "/images/Home-page-0.png",
        circleColor: "#1CB6D6",
        width: "700px",
        top: "-180px",
        left: "-70px"
    },
    {
        shoeImage: "/images/Home-page-1.png",
        circleColor: "#B0223A",
        width: "600px",
        top: "100px",
        left: "0px"
    },
    {
        shoeImage: "/images/Home-page-2.png",
        circleColor: "#E8792B",
        width: "650px",
        top: "100px",
        left: "0px"
    },
    {
        shoeImage: "/images/Home-page-3.png",
        circleColor: "#2E7D32",
        width: "590px",
        top: "100px",
        left: "0px"
    }
];


const shoeImage = document.querySelector(".image-moving img");
const bigCircle = document.querySelector(".big-button button");
const smallCircle = document.querySelector(".small-button button");
const buttons = document.querySelectorAll(".four-color-circles-button button");

function changeImage(index) {
    shoeImage.style.opacity = "0";
    shoeImage.style.transform = "translateX(80px) rotate(-40deg) scale(0.9)";

    setTimeout(() => {

        shoeImage.src = image_home_color[index].shoeImage;

        shoeImage.style.width = image_home_color[index].width;
        shoeImage.style.height = "auto";
        shoeImage.style.position = "absolute";
        shoeImage.style.top = image_home_color[index].top;
        shoeImage.style.left = image_home_color[index].left;

        bigCircle.style.backgroundColor = image_home_color[index].circleColor;

        const next = (index + 1) % image_home_color.length;
        smallCircle.style.backgroundColor = image_home_color[next].circleColor;

        shoeImage.style.opacity = "1";
        shoeImage.style.transform = "translateX(0) rotate(-25deg) scale(1)";

    }, 250);
}

buttons.forEach((button, index) => {

    button.addEventListener("click", function () {

        changeImage(index);

    });

});

changeImage(0);


// the new arrival section
let saved = 0;

const saveCount = document.getElementById("saveCount");
const saveButtons = document.querySelectorAll(".save-btn");

saveButtons.forEach(button => {

    button.addEventListener("click", function () {

        if (button.classList.contains("saved")) return;
        saved++;
        saveCount.textContent = saved;

        button.classList.remove("fa-regular");
        button.classList.add("fa-solid");
        button.style.color = "#e63946";
        button.classList.add("saved");

        const toastMsg = document.createElement("div");
        toastMsg.classList.add("toast-message");

        toastMsg.innerHTML = `
            <i class="fa-solid fa-heart"></i>
            <span>Item saved to wishlist!</span>
        `;

        toastContainer.appendChild(toastMsg);

        requestAnimationFrame(() => {
            toastMsg.classList.add("show");
        });

        setTimeout(() => {
            toastMsg.classList.remove("show");

            setTimeout(() => {
                toastMsg.remove();
            }, 400);

        }, 1500);

    });

});

    
// The collection section
let cart = 0;

const cartCount = document.getElementById("cartCount");
const addCartButtons = document.querySelectorAll(".add-cart");
const toastContainer = document.getElementById("toast");

addCartButtons.forEach(button => {
    button.addEventListener("click", function () {

        cart++;
        cartCount.textContent = cart;

        const toastMsg = document.createElement("div");
        toastMsg.classList.add("toast-message");
        toastMsg.innerHTML = `<i class="fa-solid fa-circle-check"></i> Item added to cart!`;

        toastContainer.appendChild(toastMsg);
        requestAnimationFrame(() => {
            toastMsg.classList.add("show");
        });

        setTimeout(() => {
            toastMsg.classList.remove("show");
            setTimeout(() => toastMsg.remove(), 400); // wait for transition to finish
        }, 1000);
    });
});

const toastMsg = document.createElement("div");
toastMsg.classList.add("toast-message");
toastMsg.innerHTML = `
    <i class="fa-solid fa-circle-check"></i>
    <span>Item added to cart!</span>
`;