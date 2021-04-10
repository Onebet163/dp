let arrow = document.getElementById("toup");

let sections2 = {
    1: document.getElementById("main"),
}

sections2[1].scrollIntoView();
let i2 = 1;

arrow.addEventListener("click", () => {
    sections2[1].scrollIntoView({
        behavior: 'smooth',
        block: 'start',
    });

    i2 = 1;
});
