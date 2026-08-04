const Animal = require("../models/animalModel");

// GET ALL
const getAnimals = async (req, res) => {

    try {

        const userId = req.user.id;

        const animals = await Animal.getAnimals(userId);

        res.json({
            animals
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to retrieve animals"
        });

    }

};

// GET ONE
const getAnimalById = async (req, res) => {

    try {

        const id = Number(req.params.id);

        const userId = req.user.id;

        const rows = await Animal.getAnimalById(id, userId);

        if (rows.length === 0) {

            return res.status(404).json({
                message: "Animal not found"
            });

        }

        res.json(rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to retrieve animal"
        });

    }

};

// ADD
const addAnimal = async (req, res) => {

    try {

        const { name, numLegs } = req.body;

        const userId = req.user.id;

        if (!name || numLegs === undefined) {

            return res.status(400).json({
                message: "name and numLegs are required"
            });

        }

        const existing = await Animal.checkDuplicate(name, userId);

        if (existing.length > 0) {

            return res.status(409).json({
                message: "Animal already exists"
            });

        }

        const result = await Animal.addAnimal(
            name,
            numLegs,
            userId
        );

        res.status(201).json({
            message: "Animal added",
            id: result.insertId
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to add animal"
        });

    }

};

// UPDATE
const updateAnimal = async (req, res) => {

    try {

        const id = Number(req.params.id);

        const userId = req.user.id;

        const { name, numLegs } = req.body;

        const result = await Animal.updateAnimal(
            id,
            name,
            numLegs,
            userId
        );

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Animal not found"
            });

        }

        res.json({
            message: "Animal updated"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to update animal"
        });

    }

};

// DELETE
const deleteAnimal = async (req, res) => {

    try {

        const id = Number(req.params.id);

        const userId = req.user.id;

        const result = await Animal.deleteAnimal(
            id,
            userId
        );

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Animal not found"
            });

        }

        res.json({
            message: "Animal deleted"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to delete animal"
        });

    }

};

module.exports = {
    getAnimals,
    getAnimalById,
    addAnimal,
    updateAnimal,
    deleteAnimal
};