const express = require("express");
const router = express.Router();

const apiRoutes = require("./apiRoutes");

// route halaman utama
router.get("/", (req, res) => {
  res.send("Selamat datang di Aplikasi Rekomendasi Minuman Favorit!");
});

// route halaman about
router.get("/about", (req, res) => {
  res.send("Aplikasi ini digunakan untuk mengumpulkan minuman favorit.");
});

// route api
router.use("/api", apiRoutes);

module.exports = router;
