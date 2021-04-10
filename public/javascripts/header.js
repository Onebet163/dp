let brg = document.getElementById("brg");
let mob = document.getElementById("mob");

brg.addEventListener("click", (e) => {
    mob.classList.toggle("mob-menu--active");
});