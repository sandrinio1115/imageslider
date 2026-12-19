const overlay = document.querySelector(".overlay") as HTMLDivElement;
const images = document.querySelectorAll(".slide-pic");
const fullImg = document.getElementById("full-img") as HTMLImageElement;

overlay.addEventListener("click", ()=> {
    overlay.style.display = "none";
})

images.forEach(image =>{
    image.addEventListener("click", (e)=>{
    const target = e.currentTarget as HTMLImageElement;
    fullImg.src = target.src;
    overlay.style.display = "flex";
});
});