
const Todo = require("../models/Todo.js");

// Créer une tâche
exports.createTodo = async (req, res) => {
    try {
        const { title } = req.body;

        const todo = await Todo.create({
            title,
            userId: req.user.id
        });

        res.status(201).json({
            message: "Tâche créée avec succès !",
            todo
        });
        

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la création.",
            error: error.message
        });
    }
};

// Afficher les tâches de l'utilisateur connecté
exports.getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({
            userId: req.user.id
        });

        res.status(200).json({
            message: "Liste des tâches récupérée !",
            todos
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la récupération des tâches.",
            error: error.message
        });
    }
};

// Modifier une tâche
exports.updateTodo = async (req, res) => {
    try {
        const { title, completed } = req.body;

        const todo = await Todo.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            {
                title,
                completed
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!todo) {
            return res.status(404).json({
                message: "Tâche introuvable."
            });
        }

        res.status(200).json({
            message: "Tâche modifiée avec succès !",
            todo
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la modification.",
            error: error.message
        });
    }
};

 // Supprimer une tâche
exports.deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!todo) {
            return res.status(404).json({
                message: "Tâche introuvable."
            });
        }

        res.status(200).json({
            message: "Tâche supprimée avec succès !"
        });

    } catch (error) {
        res.status(500).json({
            message: "Erreur lors de la suppression.",
            error: error.message
        });
    }
};
