
const User = require("../models/User.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Tous les champs sont obligatoires."
            });
        }

        // Vérifier la longueur du mot de passe
        if (password.length < 8) {
            return res.status(400).json({
                message: "Le mot de passe doit contenir au moins 8 caractères."
            });
        }

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Cet utilisateur existe déjà."
            });
        }

        // Crypter le mot de passe
        const hashedPassword = await bcrypt.hash(password, 10);

        // Créer l'utilisateur
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Inscription réussie !",
            userId: user._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de l'inscription.",
            error: error.message
        });
    }
};


// ==================================
// CONNEXION D'UN UTILISATEUR
// ==================================

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Vérifier les champs obligatoires
        if (!email || !password) {
            return res.status(400).json({
                message: "L'email et le mot de passe sont obligatoires."
            });
        }

        // Rechercher l'utilisateur
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Utilisateur introuvable."
            });
        }

        // Vérifier le mot de passe
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Mot de passe incorrect."
            });
        }

        // Générer un token JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Connexion réussie !",
            token
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la connexion.",
            error: error.message
        });
    }
};
