const pool = require("../database");

const getAnimals = async (id, numLegs) => {
    if (id) {
        const [rows] = await pool.execute(
            "SELECT * FROM animals WHERE id=?",
            [id]
        );
        return rows;
    }

    if (numLegs) {
        const [rows] = await pool.execute(
            "SELECT * FROM animals WHERE numLegs=?",
            [numLegs]
        );
        return rows;
    }

    const [rows] = await pool.execute(
        "SELECT * FROM animals"
    );

    return rows;
};

const getAnimalById = async (id) => {
    const [rows] = await pool.execute(
        "SELECT * FROM animals WHERE id=?",
        [id]
    );

    return rows;
};

const animalExists = async (name) => {
    const [rows] = await pool.execute(
        "SELECT id FROM animals WHERE name=?",
        [name]
    );

    return rows;
};

const addAnimal = async (name, numLegs) => {
    const [result] = await pool.execute(
        "INSERT INTO animals(name,numLegs) VALUES(?,?)",
        [name, numLegs]
    );

    return result;
};

const updateAnimal = async (id, name, numLegs) => {
    const [result] = await pool.execute(
        "UPDATE animals SET name=?, numLegs=? WHERE id=?",
        [name, numLegs, id]
    );

    return result;
};

const deleteAnimal = async (id) => {
    const [result] = await pool.execute(
        "DELETE FROM animals WHERE id=?",
        [id]
    );

    return result;
};

module.exports = {
    getAnimals,
    getAnimalById,
    animalExists,
    addAnimal,
    updateAnimal,
    deleteAnimal
};