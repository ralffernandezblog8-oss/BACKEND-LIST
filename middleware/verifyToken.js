// require("dotenv").config();

// const API_TOKEN = process.env.API_TOKEN;

// const verifyToken = (req, res, next) => {

//     const authHeader = req.headers.authorization;

//     if (!authHeader) {
//         return res.status(401).json({
//             message: "API token is required"
//         });
//     }

//     if (authHeader !== `Bearer ${API_TOKEN}`) {
//         return res.status(403).json({
//             message: "Invalid API token"
//         });
//     }

//     next();
// };

// module.exports = verifyToken;