const Animal = require("../models/animalModel");

const getAnimals = async (req, res) => {

    try {

        const { id, numLegs } = req.query;

        let animals;

        if (id) {

            animals = await Animal.getById(id);

        } else if (numLegs) {

            animals = await Animal.getByLegs(numLegs);

        } else {

            animals = await Animal.getAll();

        }

        res.json({
            animals
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Unable to retrieve animals"
        });

    }

};

const getAnimalById = async (req, res) => {

    try {

        const rows = await Animal.getById(req.params.id);

        if (rows.length == 0) {

            return res.status(404).json({
                message: "Animal not found"
            });

        }

        res.json(rows[0]);

    } catch (err) {

        console.error(err);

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

        const existing = await Animal.getByName(name);

        if (existing.length > 0) {

            return res.status(409).json({
                message: "Animal already exists."
            });

        }

        const result = await Animal.add(name, numLegs);

        res.status(201).json({
            message: "Animal added",
            id: result.insertId
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Unable to add animal"
        });

    }

};

const updateAnimal = async (req, res) => {

    try {

        const { name, numLegs } = req.body;

        if (!name || numLegs === undefined) {

            return res.status(400).json({
                message: "name and numLegs are required"
            });

        }

        const result = await Animal.update(
            req.params.id,
            name,
            numLegs
        );

        if (result.affectedRows == 0) {

            return res.status(404).json({
                message: "Animal not found"
            });

        }

        const rows = await Animal.getById(req.params.id);

        res.json(rows[0]);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Unable to update animal"
        });

    }

};

const deleteAnimal = async (req, res) => {

    try {

        const result = await Animal.remove(req.params.id);

        if (result.affectedRows == 0) {

            return res.status(404).json({
                message: "Animal not found"
            });

        }

        res.json({
            message: "Animal deleted"
        });

    } catch (err) {

        console.error(err);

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