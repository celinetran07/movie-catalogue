const express = require("express");
const app = express();

app.use(express.json())
const dotenv = require('dotenv');
dotenv.config();


app.get("/", (req, res) => {
    res.send("Hello World!");

});

const users = new Array();



app.post("/users", (req, res) => {
    const n = req.body.name;
    const e = req.body.email;
    const p = req.body.picture;
    const user = { "name": n, "email": e, "picture": p };
    const existingUsers = users.findIndex(u => u.email === e);
    if (existingUsers === -1) {
        users.push(user);
        res.send(user);
    } else {
        res.send("User already exists");
    }
});






module.exports = app;