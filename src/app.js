const express = require("express");
const app = express();

const mainRoute = require("./routes/index");

// middleware untuk membaca body JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routing
app.use("/", mainRoute);

// error handler
const errorHandler = require("./middlewares/errorHandler");
app.use(errorHandler);

module.exports = app;
