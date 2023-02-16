const express = require("express");
const app = express();
let cors = require("cors");

app.use(cors());

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get('/details', (req, res) => res.send("Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of bein..."));

module.exports = app;