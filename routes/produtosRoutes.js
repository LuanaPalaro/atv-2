const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtosControllers')

// Rota para obter todos os produtos
router.get('/', produtoController.getAllProdutos);

// Rota para obter produto por id
router.get('/:id', produtoController.getProdutoById);

// Rota para criar novo produto
router.post('/', produtoController.createProduto);

// Rota para atualizar produto
router.put('/:id', produtoController.updateProduto);

// Rota para deletar produto
router.delete('/:id', produtoController.deleteProduto);

module.exports = router;