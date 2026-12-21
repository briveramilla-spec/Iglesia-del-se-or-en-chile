// MENU RESPONSIVE

const menuToggle =
document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("actiive");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ?'<i class="fa-solid fa-xmark"></i>'
        :'<i class="fa-solid fa-bars"></i>';
});

// CERRAR MENU AL SELECIONAR UNA SECCION

document.querySelectorAll(".nav-links a").forEach(link=> {
    link.addEventListener("click", () =>{

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';
    });

});

// CAMBIAR NAVBAR AL DESPAZARSE

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});