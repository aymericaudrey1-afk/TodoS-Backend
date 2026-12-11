const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Importation des routes
const authRoutes = require("./routes/authRoutes.js");
const todoRoutes = require("./routes/todoRoutes.js");

// Initialisation de l'application
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

// Route d'accueil
app.get("/", (_req, res) => {
    res.send("Mon serveur backend fonctionne !");
});

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connexion à MongoDB réussie !");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Serveur lancé sur le port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Erreur de connexion MongoDB :", error.message);
    });