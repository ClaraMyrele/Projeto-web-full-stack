'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('products', [
      {
        enabled: true,
        name: 'Tênis Nike Revolution',
        slug: 'tenis-nike-revolution',
        stock: 50,
        description: 'Tênis ideal para corrida.',
        price: 299.90,
        price_with_discount: 249.90,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('products', null, {});
  }
};