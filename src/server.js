require('dotenv').config(); 
const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3000;

console.log('🔄 Iniciando processo de boot da RedRoute...');

async function startServer() {
  try {
    // 1. Tenta autenticar no MySQL
    await sequelize.authenticate();
    console.log('✅ Conexão estabelecida com o banco redroute_db!');

    // 2. Inicia o servidor Express
    // O app.listen é o que mantém o processo vivo 
    app.listen(PORT, () => {
      console.log(`🚀 Servidor online em: http://localhost:${PORT}`);
      console.log('📢 Aguardando requisições no Postman...');
    });

  } catch (error) {
    console.error('❌ Erro crítico ao iniciar o servidor:');
    console.error(error);
    process.exit(1); // Fecha o processo se houver erro real
  }
}

// Chamar a função explicitamente
startServer();