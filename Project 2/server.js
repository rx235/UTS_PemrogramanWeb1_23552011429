const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Dummy Data
let users = [];

// Register
app.post("/register", (req, res) => {
    const { nama, email, password } = req.body;

    users.push({ nama, email, password });
    res.json({ message: "Registrasi berhasil" });
});

// Login
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ message: "Email atau password salah" });
    }

    res.json({ message: "Login berhasil" });
});

app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});
