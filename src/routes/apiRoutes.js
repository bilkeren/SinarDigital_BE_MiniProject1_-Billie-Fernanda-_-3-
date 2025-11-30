const express = require("express");
const router = express.Router();

const controller = require("../controllers/apiController");
const validator = require("../middlewares/validator");

// menerima input minuman
router.post("/minuman", validator, controller.addDrink);

// menampilkan semua minuman yang tersimpan
router.get("/minuman", controller.getDrinks);

module.exports = router;
