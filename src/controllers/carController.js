const carRepository = require("../repositories/carRepository");
//Listar
async function listCars(req, res) {
    try {
        const cars = await carRepository.getAllCars();
        res.json(cars);
    } catch (err) {
        res.status(500).json({ erro: "Erro ao buscar carros", detalhe: err.message });
    }
}

//Buscar por id
async function getCar(req, res) {
    try {
        const car = await carRepository.getCarById(req.params.id);

        if (!car) {
            return res.status(404).json({ erro: "carro não encontrado" })
        }
        res.json(car);   
    } catch (err) {
        res.status(500).json({ erro: "Erro ao buscar carro", detalhe: err.message });
    }
}

//Criar
async function createCar(req, res) {
    try {
        const { modelo, marca, ano } = req.body;
        if (!modelo || !marca || !ano) {
            return res.status(400).json({ erro: "Modelo, marca e ano são obrigatórios" });
        }
        const insertId = await carRepository.createCar(modelo, marca, ano);
        res.status(201).json({ mensagem: "Carro criado com sucesso", id: insertId });
    } catch (err) {
        res.status(500).json({ erro: "Erro ao criar carro", detalhe: err.message });
    }
}

//Atualizar
async function updateCar(req, res) {
    try {
        const { modelo, marca, ano } = req.body;
        if (!modelo || !marca || !ano) {
            return res.status(400).json({ erro: "Modelo, marca e ano são obrigatórios" });
        }
        const updated = await carRepository.updateCar(req.params.id, modelo, marca, ano);
        if (!updated) {
            return res.status(404).json({ erro: "Carro não encontrado para atualização" });
        }
        res.json({ mensagem: "Carro atualizado com sucesso" });
    } catch (err) {
        res.status(500).json({ erro: "Erro ao atualizar carro", detalhe: err.message });
    }
}

//Deletar
async function deleteCar(req, res) {
    try {
        const deleted = await carRepository.deleteCar(req.params.id);
        if (!deleted) {
            return res.status(404).json({ erro: "Carro não encontrado para deleção" });
        }
        res.json({ mensagem: "Carro deletado com sucesso" });
    } catch (err) {
        res.status(500).json({ erro: "Erro ao deletar carro", detalhe: err.message });
    }
}

module.exports = {
    listCars,
    getCar,
    createCar,
    updateCar,
    deleteCar
};