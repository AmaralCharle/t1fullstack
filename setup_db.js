const mysql = require('mysql2/promise');

async function setupDB() {
    try {
        console.log("Tentando conectar no MySQL...");
        // Conecta sem especificar banco de dados para poder criá-lo se não existir
        const connection = await mysql.createConnection({
            host: 'localhost',
            port: 3307,
            user: 'root',
            password: 'root'
        });

        console.log("Conexão bem sucedida. Criando banco se não existir...");
        await connection.query('CREATE DATABASE IF NOT EXISTS loja_de_carros');
        
        console.log("Usando banco loja_de_carros...");
        await connection.query('USE loja_de_carros');

        console.log("Criando tabela carros se não existir...");
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS carros (
                id INT AUTO_INCREMENT PRIMARY KEY,
                modelo VARCHAR(255) NOT NULL,
                marca VARCHAR(255) NOT NULL,
                ano INT NOT NULL
            )
        `;
        await connection.query(createTableQuery);

        console.log("Tabela carros verificada/criada com sucesso!");
        await connection.end();
        console.log("Tudo pronto!");
    } catch (err) {
        console.error("Erro ao configurar DB:", err.message);
    }
}

setupDB();
