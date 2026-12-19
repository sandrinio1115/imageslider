const overlay = document.querySelector(".overlay") as HTMLDivElement;
const images = document.querySelectorAll<HTMLImageElement>(".slide-pic");
const fullImg = document.getElementById("full-img") as HTMLImageElement;

overlay.addEventListener("click", ()=> {
    overlay.style.display = "none";
})

images.forEach(image =>{
    image.addEventListener("click", ()=>{
    fullImg.src = image.src;
    overlay.style.display = "flex";
});
});