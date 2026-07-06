const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "e_bourg"
});

db.connect(err => {
    if (err) {
        console.log("Erreur DB", err);
    } else {
        console.log("DB connectée");
    }
});

module.exports = db;