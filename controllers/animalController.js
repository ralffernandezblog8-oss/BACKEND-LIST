const Animal = require("../models/animalModel");

const getAnimals = async (req, res) => {
    try {

        const { id, numLegs } = req.query;

        const animals = await Animal.getAnimals(id, numLegs);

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

const getAnimalById = async (req, res) => {

    try {

        const id = Number(req.params.id);

        const rows = await Animal.getAnimalById(id);

        if (rows.length == 0) {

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

const addAnimal = async (req, res) => {

    try {

        const { name, numLegs } = req.body;

        if (!name || numLegs === undefined) {

            return res.status(400).json({
                message: "name and numLegs are required"
            });

        }

        const existing = await Animal.animalExists(name);

        if (existing.length > 0) {

            return res.status(409).json({
                message: "Animal already exists."
            });

        }

        const result = await Animal.addAnimal(name, numLegs);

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

const updateAnimal = async (req, res) => {

    try {

        const id = Number(req.params.id);

        const { name, numLegs } = req.body;

        if (!name || numLegs === undefined) {

            return res.status(400).json({
                message: "name and numLegs are required"
            });

        }

        const result = await Animal.updateAnimal(id, name, numLegs);

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Animal not found"
            });

        }

        const rows = await Animal.getAnimalById(id);

        res.json(rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to update animal"
        });

    }

};

const deleteAnimal = async (req, res) => {

    try {

        const id = Number(req.params.id);

        const result = await Animal.deleteAnimal(id);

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