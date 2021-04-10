let btns = document.querySelectorAll(".item__trash");

btns.forEach((item, i) => {
   item.addEventListener("click", () => {
       let items = localStorage.getItem("items");

       let replace = item.getAttribute("id") + "-";

       items = items.replace(replace, "");

       localStorage.setItem("items", items);

       window.location = "/cart?i=" + items;
   });
});