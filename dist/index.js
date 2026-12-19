const overlay = document.querySelector(".overlay");
const images = document.querySelectorAll(".slide-pic");
const fullImg = document.getElementById("full-img");
overlay.addEventListener("click", () => {
    overlay.style.display = "none";
});
images.forEach(image => {
    image.addEventListener("click", (e) => {
        const target = e.currentTarget;
        fullImg.src = target.src;
        overlay.style.display = "flex";
    });
});
export {};
