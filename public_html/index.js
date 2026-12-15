function init(){
    hamburger = document.querySelector(".hamburger");
    nav = document.querySelector("nav");
    container = document.querySelector(".container");
    hamburger.onclick = function() {
        nav.classList.toggle("active");
        container.classList.toggle("active");
        document.querySelector("body").style.zIndex = "-1";
        console.log("hmm");
    }
}
