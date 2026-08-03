const pool = require("../database");

const getAll = async () => {
    const [rows] = await pool.execute(
        "SELECT * FROM animals"
    );
    return rows;
};

const getById = async (id) => {
    const [rows] = await pool.execute(
        "SELECT * FROM animals WHERE id=?",
        [id]
    );
    return rows;
};

const getByLegs = async (numLegs) => {
    const [rows] = await pool.execute(
        "SELECT * FROM animals WHERE numLegs=?",
        [numLegs]
    );
    return rows;
};

const getByName = async (name) => {
    const [rows] = await pool.execute(
        "SELECT id FROM animals WHERE name=?",
        [name]
    );
    return rows;
};

const add = async (name, numLegs) => {

    const [result] = await pool.execute(
        "INSERT INTO animals(name,numLegs) VALUES(?,?)",
        [name, numLegs]
    );

    return result;
};

const update = async (id, name, numLegs) => {

    const [result] = await pool.execute(
        "UPDATE animals SET name=?, numLegs=? WHERE id=?",
        [name, numLegs, id]
    );

    return result;
};

const remove = async (id) => {

    const [result] = await pool.execute(
        "DELETE FROM animals WHERE id=?",
        [id]
    );

    return result;
};

module.exports = {
    getAll,
    getById,
    getByLegs,
    getByName,
    add,
    update,
    remove
};