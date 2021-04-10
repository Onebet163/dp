let cart = document.getElementById("cart");
let cart2 = document.getElementById("cart2");

cart.addEventListener("click", (e) => {
    e.preventDefault();
    let items = localStorage.getItem("items");

    window.location = "http://dearpainter.com.ua/cart?i=" + items;
})

cart2.addEventListener("click", (e) => {
    e.preventDefault();
    let items = localStorage.getItem("items");

    window.location = "http://dearpainter.com.ua/cart?i=" + items;
})