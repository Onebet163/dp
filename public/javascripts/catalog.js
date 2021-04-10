let labels = document.querySelectorAll(".first__stock");
let buys = document.querySelectorAll(".second__buy");

labels.forEach((item, i) => {
    if (item.innerText === "В наличии") item.style.color = "#26CD73";
    if (item.innerText === "Немного") item.style.color = "#E1C15A";
    if (item.innerText === "Кончился") item.style.color = "#e74c3c";
});

buys.forEach((item, i) => {
   item.addEventListener("click", (e) => {
       e.preventDefault();

       let pictId = item.getAttribute("id");
       let storageItems = localStorage.getItem("items");
       let str = "n" + pictId;
       let n = document.getElementById(str).value;
       let newStr = storageItems;

       for (let i = 0; i < n; i++) {
           newStr += pictId + "-";
       }

       localStorage.setItem("items", newStr);

       swal("Успешно!", "Вы добавили товар в корзину!", "success");
   });
});