let btn = document.getElementById("pay");
let items = document.getElementById("items").value;
let sum = document.getElementById("sum").value;
let type = document.getElementById("card");

console.log(new Date().getFullYear());

btn.addEventListener("click", (e) => {
    e.preventDefault();

    let address = document.getElementById("address").value;
    let zip = document.getElementById("zip").value;
    let name = document.getElementById("name").value;
    let surname = document.getElementById("surname").value;
    let lastname = document.getElementById("lastname").value;
    let number = document.getElementById("number").value;

    if (address && zip && name && surname && lastname && type.checked) {
        window.location = `createPayment?number=${number}&fio=${surname + "-" + name + "-" + lastname}&sum=${sum}&items=${items}&address=${address}&city=${zip}`;

        if (localStorage.getItem("name")) {
            let request = new XMLHttpRequest();
            let url = "createShip?number=" + number + "&fio=" + surname + "-" + name + "-" + lastname + "&items=" + localStorage.getItem("items") + "&author=" + localStorage.getItem("name") + "&address=" + address + "&out=" + new Date().getDate() + "." + new Date().getMonth() + "." + new Date().getFullYear();
        }

        request.open("GET", url);
        request.setRequestHeader('Content-Type', 'application/x-www-form-url');
        request.send();
    }
    else if (address && zip && name && surname && lastname && !type.checked) {
        window.location = `createNal?number=${number}&fio=${surname + "-" + name + "-" + lastname}&sum=${sum}&items=${items}&address=${address}&city=${zip}`;

        if (localStorage.getItem("name")) {
            let request = new XMLHttpRequest();
            let url = "createShip?&number=" + number + "&fio=" + surname + "-" + name + "-" + lastname + "&items=" + localStorage.getItem("items") + "&author=" + localStorage.getItem("name") + "&address=" + address + "&out=" + new Date().getDate() + "." + new Date().getMonth() + "." + new Date().getFullYear();
        }

        request.open("GET", url);
        request.setRequestHeader('Content-Type', 'application/x-www-form-url');
        request.send();
    }

});