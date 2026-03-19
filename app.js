const express = require('express');
const app = express();
const port = 3000;

// Middleware para ler o corpo das requisições em formato JSON
app.use(express.json());

// Importando as rotas dos produtos
const produtoRoutes = require('./routes/produtosRoutes');

// Usando as rotas dos produtos com o prefixo /produtos
app.use('/produtos', produtoRoutes);

// Iniciando o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}/produtos`);
});