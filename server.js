require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
//token
const API_TOKEN = process.env.API_TOKEN;

app.use(cors());
app.use(express.json());







const loginUser = async(req,res)=>{

    try{

        const {username,password}=req.body;


        const [rows]=await pool.execute(
            "SELECT * FROM users WHERE username=?",
            [username]
        );


        if(rows.length===0){

            return res.status(401).json({
                message:"Invalid username or password"
            });

        }


        const user = rows[0];


        const match = await bcrypt.compare(
            password,
            user.password
        );


        if(!match){

            return res.status(401).json({
                message:"Invalid username or password"
            });

        }


        const token = jwt.sign(
            {
                id:user.id,
                username:user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1h"
            }
        );


        res.json({

            message:"Login successful",

            token:token

        });


    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"Login failed"
        });

    }

};


app.post("/login",loginUser);
// function ng token
const verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization;


    if (!authHeader) {
        return res.status(401).json({
            message: "API token is required"
        });
    }


    // Check API_TOKEN muna
    if (authHeader === `Bearer ${API_TOKEN}`) {
        return next();
    }


    // Check JWT user token
    const token = authHeader.split(" ")[1];


    if (!token) {
        return res.status(401).json({
            message: "Invalid token format"
        });
    }


    jwt.verify(
        token,
        process.env.JWT_SECRET,
        (err, user) => {

            if (err) {
                return res.status(403).json({
                    message: "Invalid API token"
                });
            }


            req.user = user;

            next();

        }
    );

};
//
app.get("/", (request, response) => {
    response.json({
        message: "Task API is running",
    });
});
const getAnimals = async (req, res) => {
    try {
        const { id, numLegs } = req.query;

        let rows;

        if (id) {
            [rows] = await pool.execute(
                "SELECT * FROM animals WHERE id = ?",
                [id]
            );
        } else if (numLegs) {
            [rows] = await pool.execute(
                "SELECT * FROM animals WHERE numLegs = ?",
                [numLegs]
            );
        } else {
            [rows] = await pool.execute(
                "SELECT * FROM animals"
            );
        }

        res.json({
            animals: rows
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

        const [rows] = await pool.execute(
            "SELECT * FROM animals WHERE id = ?",
            [id]
        );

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

// Get all tasks
app.get("/animals", getAnimals);
app.get("/animals/:id", getAnimalById);


const updateAnimal = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, numLegs } = req.body;

if (!name || numLegs === undefined) {
    return res.status(400).json({
        message: "name and numLegs are required"
    });
}

       const [result] = await pool.execute(
    "UPDATE animals SET name = ?, numLegs = ? WHERE id = ?",
    [name, numLegs, id]
);

if (result.affectedRows === 0) {
    return res.status(404).json({
        message: "Animal not found"
    });
}

const [rows] = await pool.execute(
    "SELECT * FROM animals WHERE id = ?",
    [id]
);

res.json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to update animal"
        });
    }
};

app.put("/animals/:id", verifyToken, updateAnimal);



const deleteAnimal = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const [result] = await pool.execute(
            "DELETE FROM animals WHERE id = ?",
            [id]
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

app.delete("/animals/:id", verifyToken, deleteAnimal);

const addAnimal = async (req, res) => {
    try {
        const { name, numLegs } = req.body;

        if (!name || numLegs === undefined) {
            return res.status(400).json({
                message: "name and numLegs are required"
            });
        }

        // Check kung may kaparehong name
        const [existing] = await pool.execute(
            "SELECT id FROM animals WHERE name = ?",
            [name]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                message: "Animal already exists."
            });
        }

        // Insert kapag wala pang kapareho
        const [result] = await pool.execute(
            "INSERT INTO animals (name, numLegs) VALUES (?, ?)",
            [name, numLegs]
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

app.post("/animals", verifyToken, addAnimal);

async function startServer() {
    try {
        const connection = await pool.getConnection();
        console.log("Connected to MySQL successfully");
        connection.release();
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Unable to connect to MySQL:", error.message);
        process.exit(1);
    }
}




const registerUser = async (req, res) => {

    try {

        const { username, password } = req.body;


        if(!username || !password){
            return res.status(400).json({
                message:"Username and password required"
            });
        }


        const [existing] = await pool.execute(
            "SELECT id FROM users WHERE username = ?",
            [username]
        );


        if(existing.length > 0){
            return res.status(409).json({
                message:"Username already exists"
            });
        }


        const hashedPassword = await bcrypt.hash(password,10);


        await pool.execute(
            "INSERT INTO users(username,password) VALUES(?,?)",
            [
                username,
                hashedPassword
            ]
        );


        res.status(201).json({
            message:"User registered successfully"
        });


    } catch(error){

        console.log(error);

        res.status(500).json({
            message:"Register failed"
        });

    }

};



app.post("/register", registerUser);
startServer();   



