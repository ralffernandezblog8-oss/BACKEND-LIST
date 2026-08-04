const express = require("express");

const router = express.Router();

const {
    getAnimals,
    getAnimalById,
    addAnimal,
    updateAnimal,
    deleteAnimal
} = require("../controllers/animalController");

router.get("/", getAnimals);
router.get("/:id", getAnimalById);
router.post("/", addAnimal);
router.put("/:id", updateAnimal);
router.delete("/:id", deleteAnimal);

module.exports = router;