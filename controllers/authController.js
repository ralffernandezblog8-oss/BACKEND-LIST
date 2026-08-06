const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Auth = require("../models/authModel");


// ======================
// REGISTER
// ======================
const register = async (req, res) => {
    try {

        const {
            username,
            email,
            password
        } = req.body;


        if (!username || !email || !password) {

            return res.status(400).json({
                message: "Username, email and password are required"
            });

        }


        // Check username existing
        const existingUsername =
        await Auth.findUserByUsername(username);


        if (existingUsername.length > 0) {

            return res.status(409).json({
                message: "Username already exists"
            });

        }



        // Check email existing
        const existingEmail =
        await Auth.findUserByEmail(email);


        if (existingEmail.length > 0) {

            return res.status(409).json({
                message: "Email already exists"
            });

        }



        // Hash password
        const hashedPassword =
        await bcrypt.hash(password, 10);



        // Save user
        await Auth.createUser(
            username,
            email,
            hashedPassword
        );



        res.status(201).json({

            message:"User registered successfully"

        });



    } catch(error){

        console.error(error);

        res.status(500).json({

            message:"Unable to register user"

        });

    }
};




// ======================
// LOGIN
// ======================
const login = async (req,res)=>{

    try{


       const {
    email,
    password
} = req.body;


     if(!email || !password){

    return res.status(400).json({
        message:"Email and password are required"
    });

}



        // Find user
        const users =
await Auth.findUserByEmail(email);



        if(users.length === 0){

            return res.status(401).json({

                message:"Invalid username or password"

            });

        }



        const user = users[0];



        // Compare password
        const validPassword =
        await bcrypt.compare(
            password,
            user.password
        );



        if(!validPassword){

            return res.status(401).json({

                message:"Invalid username or password"

            });

        }




        // Generate JWT
        const token =
        jwt.sign(

            {
                id:user.id,
                username:user.username,
                email:user.email
            },

            process.env.JWT_SECRET,

            {
                expiresIn:"1d"
            }

        );




        res.json({

            message:"Login successful",

            token,


            user:{

                id:user.id,
                username:user.username,
                email:user.email

            }

        });



    }catch(error){


        console.error(error);


        res.status(500).json({

            message:"Unable to login"

        });


    }

};



module.exports = {

    register,
    login

};