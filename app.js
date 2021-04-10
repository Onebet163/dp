let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');
let bodyParser = require("body-parser");
let mysql = require("mysql");
let session = require('express-session');
let crypto = require("crypto");
let url = require('url');
let nodemailer = require("nodemailer");

let app = express();
let urlencodedParser = bodyParser.urlencoded({
    extended: false,
})


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(
    session({
        secret: 'NCvcvR2RrpDVaCJKCqHF3bmoSh9N0OI7',
        saveUninitialized: true,
        resave: true,
    })
);

app.get('/*', function (req, res, next) {
    if (req.headers.host.match(/^www/) !== null) {
        res.redirect('http://' + req.headers.host.replace(/^www\./, '') + req.url);
    } else {
        next();
    }
});

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render("index", {
        data: {
            username: req.session.username ? req.session.username : "Войти",
            link: req.session.username ? "/lk" : "/login"
        }
    });
});

app.get('/login', (req, res) => {
    if (!req.session.username) res.render("login")
    else res.redirect("/lk");
});

app.get("/register", (req, res) => {
    if (!req.session.username) res.render("register")
    else res.redirect("/lk");
});

app.get("/admin", (req, res) => {
    if (req.session.role != "admin") res.send("У вас нет доступа к этой странице")
    else if (req.session.role == "admin") {
        res.render("admin", {
            data: {
                username: req.session.username ? req.session.username : "Войти",
                link: req.session.username ? "/lk" : "/login"
            }
        });
    }
});

async function mail(sum, items, address, city, fio, number) {
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "Yandancheats@gmail.com",
            pass: "YanSvin2007"
        }
    });

    await transporter.sendMail({
        from: 'yandancheats@gmail.com',
        to: "dearpainter.shop@gmail.com",
        subject: "НОВЫЙ ЗАКАЗ",
        text: `НАЛОЖЕННЫЙ ПЛАТЕЖ\nФИО: ${fio}\nНомер телефона: ${number}\nСумма: ${sum}\nТовары: ${items}\nНомер отделения: ${address}\nГород: ${city}`
    });
}

app.get("/createShip", (req, res) => {
    let urlRequest = url.parse(req.url, true);
    let address = urlRequest.query.address;
    let out = urlRequest.query.out;
    let author = urlRequest.query.author;
    let items = urlRequest.query.items;

    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    connection.connect();

    connection.query(`INSERT INTO shippings (status, pictures, address, authorId, outp) VALUES ("В обработке", "${items}", "${address}", "${author}", "${out}")`, (err) => {
        if (err) throw err;
    });

    connection.end();
});

app.get("/createNal", (req, res) => {
    let urlRequest = url.parse(req.url, true);
    let sum = urlRequest.query.sum;
    let items = urlRequest.query.items;
    let address = urlRequest.query.address;
    let city = urlRequest.query.city;
    let fio = urlRequest.query.fio;
    let number = urlRequest.query.number;

    mail(sum, items, address, city, fio, number);

    res.send("ЗАКАЗ ОФОРМЛЕН")
});

app.get("/cart", (req, res) => {
    let urlRequest = url.parse(req.url, true);
    let items = urlRequest.query.i.split("-");
    items.pop();
    items = items.sort();

    let newItems = [Number.parseInt(items[0])];
    let index = items[0];

    for (let i = 0; i < items.length; i++) {
        if (items[i] != index) {
            index = items[i];
            newItems.push(Number.parseInt(items[i]));
        }
    }

    newItems = newItems.sort();
    let where = "";

    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    connection.connect();

    for (let i = 0; i < newItems.length; i++) {
        if (i + 1 == newItems.length) {
            where += `id=${newItems[i]}`
        } else {
            where += `id=${newItems[i]} OR `
        }
    }

    connection.query(`SELECT * FROM products WHERE ${where}`, (err, rows) => {
        let cartItems = [];

        if (rows) {
            for (let i = 0; i < rows.length; i++) {
                let amount = 0;

                for (let j = 0; j < items.length; j++) {
                    if (rows[i].id == items[j]) {
                        amount++;
                    }
                }

                cartItems.push({
                    id: rows[i].id,
                    name: rows[i].name,
                    amount: amount,
                    price: rows[i].price,
                    image: rows[i].image,
                })
            }
        }

        let sum = 0;

        if (rows) {
            for (let i = 0; i < cartItems.length; i++) {
                sum += cartItems[i].price * cartItems[i].amount;
            }
        }

        res.render("cart", {
            data: {
                username: req.session.username ? req.session.username : "Войти",
                link: req.session.username ? "/lk" : "/login",
                sum: sum
            },
            items: cartItems,
        });
    });

    connection.end();
});

app.get("/item", (req, res) => {
    let urlRequest = url.parse(req.url, true);

    if (!urlRequest.query.n) {
        res.redirect("/catalog");
    } else {
        let connection = mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'root',
            database: 'dearpainter',
        });

        connection.connect();

        connection.query(`SELECT * FROM products WHERE id=${urlRequest.query.n}`, (err, rows) => {
           if (err) throw err;

           res.render("item", {
               data: {
                   username: req.session.username ? req.session.username : "Войти",
                   link: req.session.username ? "/lk" : "/login"
               },
               name: rows[0].name,
               image: rows[0].image,
               stock: rows[0].stock,
               descr: rows[0].descr,
               price: rows[0].price,
               type: rows[0].type,
               sizes: rows[0].sizesX + "x" + rows[0].sizesY,
           });
        });

        connection.end();
    }
});

app.get("/lk", (req, res) => {
    if (req.session.username) {
        let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

        connection.connect();

        connection.query(`SELECT * FROM shippings WHERE authorId="${req.session.username}"`, (err, rows) => {
            if (err) throw err;

            let ships = [];

            rows.forEach((item, i) => {
                ships.push({
                    id: rows[i].id,
                    item_name: rows[i].name,
                    ship_status: rows[i].status,
                    ship_out: rows[i].outp,
                    ship_in: rows[i].inp,
                    item_reviews: "Отзыв: " + rows[i].review,
                });
            });

            res.render("lk", {
                data: {
                    username: req.session.username ? req.session.username : "Войти",
                    link: req.session.username ? "/lk" : "/login"
                },
                profile_name: req.session.username,
                profile_namee: req.session.name,
                profile_surname: req.session.surname,
                profile_descr: req.session.description,
                profile_phone: req.session.phone,
                profile_email: req.session.email,
                profile_img: req.session.avatar,
                ships: ships,
            });
        });

        connection.end();
    } else {
        res.redirect("/login");
    }
});

app.get('/catalog', (req, res) => {
    let urlRequest = url.parse(req.url, true);
    let where = "";

    if (urlRequest.query.priceMin)
        where += `WHERE price > ${urlRequest.query.priceMin} AND `;
    else
        where += `WHERE price > 0 AND `;

    if (urlRequest.query.priceMax)
        where += `price < ${urlRequest.query.priceMax} AND `;
    else
        where += `price < 999999 AND `;

    if (urlRequest.query.type)
        where += `type = "${urlRequest.query.type}" AND `;
    else
        where += ``;

    if (urlRequest.query.sizesXMin)
        where += `sizesX > ${urlRequest.query.sizesXMin} AND `;
    else
        where += `sizesX > 0 AND `;

    if (urlRequest.query.sizesXMax)
        where += `sizesX < ${urlRequest.query.sizesXMax} AND `;
    else
        where += `sizesX < 99999999 AND `;

    if (urlRequest.query.sizesYMin)
        where += `sizesY > ${urlRequest.query.sizesYMin} AND `;
    else
        where += `sizesY > 0 AND `;

    if (urlRequest.query.sizesYMax)
        where += `sizesY < ${urlRequest.query.sizesYMax}`;
    else
        where += `sizesY < 99999999`;

    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    connection.connect();

    connection.query(`SELECT * FROM products ${where}`, (err, rows) => {
        if (err) throw err;

        let data = [];

        rows.forEach((item, i) => {
            data.push({
                id: rows[i].id,
                name: rows[i].name,
                price: rows[i].price,
                stock: rows[i].stock,
                image: rows[i].image,
            });
        });

        res.render("catalog", {
            products: data,
            data: {
                username: req.session.username ? req.session.username : "Войти",
                link: req.session.username ? "/lk" : "/login"
            }
        });
    });

    connection.end();
});

app.get("/editPayment", (req, res) => {
    let urlRequest = url.parse(req.url, true);

    res.render("edit", {
        data: {
            username: req.session.username ? req.session.username : "Войти",
            link: req.session.username ? "/lk" : "/login"
        },
        sum: urlRequest.query.sum,
        items: urlRequest.query.items,
    });
});

app.get("/cleanCart", (req, res) => {
    res.render("aue");
})

app.get("/leave", (req, res) => {
    req.session.id = null;
    req.session.name = null;
    req.session.surname = null;
    req.session.username = null;
    req.session.description = null;
    req.session.email = null;
    req.session.role = null;
    req.session.avatar = null;
});

app.get("/createPayment", (req, res) => {
    let urlRequest = url.parse(req.url, true);

    let sum = urlRequest.query.sum;
    let items = urlRequest.query.items;
    let address = urlRequest.query.address;
    let zip = urlRequest.query.city;
    let accountId = req.session.username || "demo" ;
    let fio = urlRequest.query.fio;
    let number = urlRequest.query.number;
    let desc = "Номер телефона: " + number + "_ФИО: " + fio + "_Ник: " + accountId + "_" + "Сумма: " + sum + "_" + "Товары: " + items + "_" + "Номер отделения: " + address + "_" + "Город: " + zip;
    let signature = accountId + "{up}" + "UAH" + "{up}" + desc + "{up}" + sum + "{up}" + "2bd3f88e111c7c0b4b7a032fe26948bc";
    let shasum = crypto.createHash('sha256');
    shasum.update(signature);
    signature = shasum.digest("hex");

    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    res.redirect(`https://unitpay.money/pay/407729-ae051?sum=${sum}&account=${accountId}&desc=${desc}&currency=UAH&signature=${signature}`)
});

app.post('/loginController', urlencodedParser, (req, res) => {
    let username = req.body.login;
    let password = req.body.password;
    let shasum = crypto.createHash('sha256');
    shasum.update(password);
    password = shasum.digest('hex');

    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    connection.connect()

    connection.query('SELECT * FROM `users` WHERE `username`="' + username + '" AND `password`="' + password + '"', (err, rows) => {
        if (err) throw err;
        if (rows.length === 1) {
            req.session.id = rows[0].id;
            req.session.name = rows[0].name;
            req.session.surname = rows[0].surname;
            req.session.username = rows[0].username;
            req.session.description = rows[0].description;
            req.session.email = rows[0].email;
            req.session.role = rows[0].role;
            req.session.avatar = rows[0].avatar;

            res.redirect("/lk");
        } else if (rows.length === 0) {
            res.send("Не существует такого пользователя!");
        }
    });

    connection.end();
});

function register(name, surname, username, password, email) {
    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    connection.connect();

    connection.query("INSERT INTO `users` (`name`, `surname`, `username`, `password`, `email`) " +
        "VALUES ('" + name + "', '" + surname + "', '" + username + "', '" + password + "', '" + email + "')", (err) => {
        if (err) throw err;
    });

    connection.end();
}

app.post('/registerController', urlencodedParser, (req, res) => {
    let length = 1;
    let name = req.body.name;
    let surname = req.body.surname;
    let username = req.body.username;
    let password = req.body.password;
    let email = req.body.email;
    let shasum = crypto.createHash('sha256');
    shasum.update(password);
    password = shasum.digest('hex');

    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    connection.connect();

    connection.query("SELECT * FROM `users` WHERE `username`='" + username + "'", (err, rows) => {
        if (err) throw err;
        console.log(rows.length)
        if (rows.length === 0) {
            register(name, surname, username, password, email);
            res.redirect('/login');
        } else if (rows.length > 0) {
            res.send("Такое имя пользователя занято!");
        }
    });

    connection.end();
});

app.post("/AddPictureController", urlencodedParser, (req, res) => {
    let name = req.body.name;
    let price = req.body.price;
    let stock = req.body.stock;
    let image = req.body.image;
    let intStock = req.body.intStock;
    let type = req.body.type;
    let sizesX = req.body.sizesX;
    let sizesY = req.body.sizesY;
    let descr = req.body.descr;

    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    connection.connect();

    connection.query(`INSERT INTO products (name, price, stock, image, intStock, type, sizesX, sizesY, descr)
                      VALUES ("${name}", "${price}", "${stock}", "${image}", "${intStock}", "${type}", "${sizesX}",
                              "${sizesY}", "${descr}")`, (err) => {
        if (err) throw err;
        res.redirect("/admin");
    });

    connection.end();
});

app.post("/DeletePictureController", urlencodedParser, (req, res) => {
    let id = req.body.id;

    let connection = mysql.createConnection({
        host: 'sql11.freemysqlhosting.net',
        user: 'sql11404752',
        password: '8X7Nf3pjaN',
        database: 'sql11404752',
    });

    connection.connect();

    connection.query(`DELETE
                      FROM products
                      WHERE id = "${id}"`, (err) => {
        if (err) throw err;
        res.redirect("/admin");
    });

    connection.end();
});


app.use(function (req, res) {
    res.status(404).render("error", {
        data: {
            status: "404",
            sub: "Как вы здесь оказались?",
            string: "Не найдено"
        }
    });
});


module.exports = app;
