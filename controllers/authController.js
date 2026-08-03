// const User = require("../models/authModel");

// const login = async (req, res) => {

//     try {

//         const { username, password } = req.body;

//         if (!username || !password) {
//             return res.status(400).json({
//                 message: "Username and password are required"
//             });
//         }

//         const rows = await User.login(username);

//         if (rows.length === 0) {
//             return res.status(401).json({
//                 message: "Invalid username or password"
//             });
//         }

//         const user = rows[0];

//         if (user.password !== password) {
//             return res.status(401).json({
//                 message: "Invalid username or password"
//             });
//         }

//         res.json({
//             message: "Login successful",
//             token: process.env.API_TOKEN
//         });

//     } catch (error) {

//         console.error(error);

//         res.status(500).json({
//             message: "Login failed"
//         });

//     }

// };

// module.exports = {
//     login
// };