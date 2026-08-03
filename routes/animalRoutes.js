const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/verifyToken");

const {
    getAnimals,
    getAnimalById,
    addAnimal,
    updateAnimal,
    deleteAnimal
} = require("../controllers/animalController");

router.get("/", verifyToken, getAnimals);

router.get("/:id", verifyToken, getAnimalById);

router.post("/", verifyToken, addAnimal);

router.put("/:id", verifyToken, updateAnimal);

router.delete("/:id", verifyToken, deleteAnimal);

module.exports = router;