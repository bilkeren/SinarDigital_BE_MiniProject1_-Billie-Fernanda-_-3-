module.exports = (req, res, next) => {
  const { nama, rasa, rating } = req.body;

  if (!nama || !rasa || !rating) {
    return res.status(400).json({
      error: "nama, rasa, dan rating wajib diisi",
    });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      error: "rating harus 1-5",
    });
  }

  next();
};
