const sqlite3 = require('sqlite3').verbose();
const dbPath = './infra/database.db';

// Abrir a conexão com o banco de dados
function openDbConnection() {
    let db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err) => {
        if (err) {
            console.error('Erro ao conectar com o banco de dados:', err.message);
        }
    });
    return db;
}

// Obter todos os produtos
function getAllProdutos(callback) {
    const db = openDbConnection();
    db.all('SELECT * FROM produtos', [], (err, rows) => {
        db.close();
        callback(err, rows);
    });
}

// Obter produto por id
function getProdutoById(id, callback) {
    const db = openDbConnection();
    db.get('SELECT * FROM produtos WHERE id = ?', [id], (err, row) => {
        db.close();
        callback(err, row);
    });
}
   
// Criar novo produto
function createProduto(produto, callback) {
    // Campos sugeridos para produtos: nome, preco, categoria, quantidade
    const { nome_produto, preco, quantidade_estoque, categoria, localizacao } = produto;
    const db = openDbConnection();
    db.run("INSERT INTO produtos (nome_produto, preco, quantidade_estoque, categoria, localizacao) VALUES(?,?,?,?,?)", 
        [nome_produto, preco, quantidade_estoque, categoria, localizacao], function(err) {
            db.close();
            callback(err, { id: this.lastID });
        }
    );
}

// Atualizar produto
function updateProduto(id, produto, callback) {
    const { nome_produto, preco, quantidade_estoque, categoria, localizacao } = produto;
    const db = openDbConnection();
    db.run('UPDATE produtos SET nome_produto = ?, preco=?, quantidade_estoque = ?, categoria = ?, localizacao = ? WHERE id = ?',
        [nome_produto, preco, quantidade_estoque, categoria, localizacao, id], function(err) {
            db.close();
            callback(err, { changes: this.changes });
        }
    );
}

// Deletar produto
function deleteProduto(id, callback) {
    const db = openDbConnection();
    db.run('DELETE FROM produtos WHERE id = ?', [id], function(err) {
        db.close();
        callback(err, { changes: this.changes });
    });
}

module.exports = {
    getAllProdutos,
    getProdutoById,
    createProduto,
    updateProduto,
    deleteProduto
};                                                                                                                               