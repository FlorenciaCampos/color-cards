const express = require("express");
require("dotenv").config();


const app = express();

// Middleware para poder leer JSON en requests (POST/PUT)
app.use(express.json());

// Endpoint de prueba
app.get("/health", (req, res) => {
  res.json({ ok: true, message: "API Color-Cards funcionando" });
});

// Puerto donde va a escuchar el servidor
const PORT = process.env.PORT || 3001;


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
