const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    try {
        // Récupérer le token envoyé dans la requête
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Accès refusé. Token manquant."
            });
        }

        const token = authHeader.split(" ")[1];

        // Vérifier le token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Identifier l'utilisateur
        req.user = {
            id: decoded.id
        };

        // Autoriser la suite
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token invalide ou expiré."
        });
    }
};

module.exports = protect;
