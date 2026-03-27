const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const sequelize = require('../config/database'); 

const db = {};

// 1. Lê todos os arquivos da pasta 'models' automaticamente 
fs.readdirSync(__dirname)
  .filter(file => {
    // Filtra arquivos ocultos, o próprio index.js e garante que sejam arquivos .js
    return (file.indexOf('.') !== 0) && (file !== 'index.js') && (file.slice(-3) === '.js');
  })
  .forEach(file => {
    // Importa o modelo e o inicializa
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

// 2. Executa as associações se elas existirem nos modelos
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Exporta a instância do sequelize (conexão) e a biblioteca Sequelize
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;