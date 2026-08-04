const pool = require("../database");

const findUserByUsername = async (username) => {
    const [rows] = await pool.execute(
        "SELECT * FROM users WHERE username = ?",
        [username]
    );

    return rows;
};

const createUser = async (username, password) => {
    const [result] = await pool.execute(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username, password]
    );

    return result;
};

module.exports = {
    findUserByUsername,
    createUser
};