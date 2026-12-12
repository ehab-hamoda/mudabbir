// mobile sidebar menu
const sidebar = document.querySelector(".sidebar");
const overlay = document.getElementById("overlay");

function toggleMenu(open) {
    sidebar.classList.toggle("open", open);
    overlay.classList.toggle("show", open);
    document.documentElement.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
}

document.getElementById("menuBtn").addEventListener("click", () => toggleMenu(true));
overlay.addEventListener("click", () => toggleMenu(false));
sidebar.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleMenu(false);
});