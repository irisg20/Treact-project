document.addEventListener("DOMContentLoaded", () => {

    const button = document.querySelector(".nav__toggle");
    const menu = document.getElementById("navMenu");

    if (!button || !menu) return;
    
    const setState = (open) => {
        menu.classList.toggle("is-open", open);
        button.textContent = open ? "✖" : "☰";
        button.setAttribute("aria-expanded" , open ? "true" : "false");
    };

    button.addEventListener("click", () => {
        const isOpen = menu.classList.contains("is-open");
        setState(!isOpen);
    });

    menu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click",() => setState(false));
    });

    document.addEventListener("click",(e) =>{
        if (!menu.contains(e.target) && !button.contains(e.target)) {
            setState(false);
        }
    });

    setState(false);




});