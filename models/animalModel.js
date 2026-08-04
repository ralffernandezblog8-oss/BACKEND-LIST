const pool = require("../database");

const getAnimals = async (userId) => {

    const [rows] = await pool.execute(
        "SELECT * FROM animals WHERE user_id = ?",
        [userId]
    );

    return rows;
};

const getAnimalById = async (id, userId) => {

    const [rows] = await pool.execute(
        "SELECT * FROM animals WHERE id = ? AND user_id = ?",
        [id, userId]
    );

    return rows;
};

const checkDuplicate = async (name, userId) => {

    const [rows] = await pool.execute(
        "SELECT id FROM animals WHERE name = ? AND user_id = ?",
        [name, userId]
    );

    return rows;
};

const addAnimal = async (name, numLegs, userId) => {

    const [result] = await pool.execute(
        "INSERT INTO animals(name, numLegs, user_id) VALUES (?, ?, ?)",
        [name, numLegs, userId]
    );

    return result;
};

const updateAnimal = async (id, name, numLegs, userId) => {

    const [result] = await pool.execute(
        "UPDATE animals SET name = ?, numLegs = ? WHERE id = ? AND user_id = ?",
        [name, numLegs, id, userId]
    );

    return result;
};

const deleteAnimal = async (id, userId) => {

    const [result] = await pool.execute(
        "DELETE FROM animals WHERE id = ? AND user_id = ?",
        [id, userId]
    );

    return result;
};

module.exports = {
    getAnimals,
    getAnimalById,
    checkDuplicate,
    addAnimal,
    updateAnimal,
    deleteAnimal
};