const express = require("express");

const router = express.Router();

const {
    getAnimals,
    getAnimalById,
    addAnimal,
    updateAnimal,
    deleteAnimal
} = require("../controllers/animalController");


// GET ALL ANIMALS
router.get("/", getAnimals);


// GET ANIMAL BY ID
router.get("/:id", getAnimalById);


// ADD ANIMAL
router.post("/", addAnimal);


// UPDATE ANIMAL
router.put("/:id", updateAnimal);


// DELETE ANIMAL
router.delete("/:id", deleteAnimal);


module.exports = router;