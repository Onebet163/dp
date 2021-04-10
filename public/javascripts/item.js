let stock = document.getElementById("stock");

if (stock.innerText == "В наличии") stock.style.color = "#26CD73"
if (stock.innerText == "Немного") stock.style.color = "#E1C15A"
if (stock.innerText == "Кончился") stock.style.color = "#e74c3c"