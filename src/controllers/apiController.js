const drinks = require("../../data/data.json");
const fs = require("fs");
const path = require("path");

exports.addDrink = (req, res) => {
  const { nama, rasa, rating } = req.body;

  const newDrink = { nama, rasa, rating };

  drinks.push(newDrink);

  // Simpan kembali ke file JSON
  fs.writeFileSync(
    path.join(__dirname, "../../data/data.json"),
    JSON.stringify(drinks, null, 2)
  );

  res.json({
    message: "Minuman berhasil ditambah!",
    data: newDrink,
  });
};

exports.getDrinks = (req, res) => {
  res.json({
    message: "Daftar minuman favorit:",
    data: drinks,
  });
};
