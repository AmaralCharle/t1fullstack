const express =  require("express");
const router = express.Router();
const carController = require("../controllers/carController");

//GET
router.get("/cars", carController.listCars);
//GET BY ID
router.get("/cars/:id", carController.getCar);
//POST (Criar)
router.post("/cars", carController.createCar);
//PUT (Atualizar)
router.put("/cars/:id", carController.updateCar);
//DELETE (Remover)
router.delete("/cars/:id", carController.deleteCar);

module.exports = router;
