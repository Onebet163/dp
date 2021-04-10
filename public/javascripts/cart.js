let btn = document.getElementById("cmplt");

btn.addEventListener("click", (e) => {
    e.preventDefault();

    let sum = document.getElementById("sum").innerText.split(" ");
    sum = Number.parseInt(sum[2]);

    let items = localStorage.getItem("items");

    window.location = `editPayment?sum=${sum}&items=${items}`;
});