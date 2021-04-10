let body = document.getElementById("body");
let link = document.getElementById("toabout");
let linktwo = document.getElementById("toabouttwo");
let sections = {
    1: document.getElementById("main"),
    2: document.getElementById("about"),
    3: document.getElementById("pay"),
    4: document.getElementById("shipping"),
    5: document.getElementById("footer"),
}
sections[1].scrollIntoView();
let oldDelta = 0;
let i = 1;

// Scroll to about block by clicking about link
link.addEventListener("click", (e) => {
    e.preventDefault();

    i = 2;

    sections[2].scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
});

linktwo.addEventListener("click", (e) => {
    e.preventDefault();

    i = 2;

    sections[2].scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
});

localStorage.setItem("items", "");

// Listener with onWheel callback
/*
body.addEventListener("wheel", onWheel);

// Get deltaScroll and scroll to needed block
function onWheel(e) {
    let delta = e.deltaY || e.detail;

    if (delta === 100 && (i + 1 > 1 && i + 1 <= 5)) {
        i = i + 1;
        console.log("scroll down")
        sections[i].scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });

        oldDelta = delta;
    } else if (delta === -100 && (i - 1 >= 1 && i - 1 < 5)) {
        i = i - 1;
        console.log("scroll up")
        sections[i].scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });

        oldDelta = delta;
    }
}
*/