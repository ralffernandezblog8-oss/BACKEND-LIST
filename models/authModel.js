const pool = require("../database");


// Find user by username
const findUserByUsername = async (username) => {

    const [rows] = await pool.execute(
        "SELECT * FROM users WHERE username = ?",
        [username]
    );

    return rows;

};


// Find user by email
const findUserByEmail = async (email) => {

    const [rows] = await pool.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows;

};


// Create user
const createUser = async (username, email, password) => {

    const [result] = await pool.execute(

        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",

        [
            username,
            email,
            password
        ]

    );

    return result;

};



module.exports = {

    findUserByUsername,
    findUserByEmail,
    createUser

};