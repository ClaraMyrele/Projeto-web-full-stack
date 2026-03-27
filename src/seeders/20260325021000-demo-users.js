'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Gerado o hash da senha
    const hashedPassword = await bcrypt.hash('Clara123', 10);

    await queryInterface.bulkInsert('users', [{
      firstname: 'Clara',
      surname: 'Admin',
      email: 'admin@redroute.com.br',
      password: hashedPassword,
      created_at: new Date(),
      updated_at: new Date()
    }], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('users', null, {});
  }
};