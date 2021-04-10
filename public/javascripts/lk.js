let name = document.getElementById("name").innerText;

localStorage.setItem("name", name);

let labels = document.querySelectorAll(".ship__status");

labels.forEach((item, i) => {
    if (item.innerText === "Получен" || item.innerText === "В пути") item.style.color = "#26CD73";
    if (item.innerText === "В обработке") item.style.color = "#E1C15A";
    if (item.innerText === "Отменен") item.style.color = "#e74c3c";
});
