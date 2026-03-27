'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('categories', [
      { 
        name: 'Calçados', 
        slug: 'calcados', 
        use_in_menu: true, 
        created_at: new Date(), 
        updated_at: new Date() 
      },
      { 
        name: 'Roupas', 
        slug: 'roupas', 
        use_in_menu: true, 
        created_at: new Date(), 
        updated_at: new Date() 
      },
      { 
        name: 'Acessórios', 
        slug: 'acessorios', 
        use_in_menu: false, 
        created_at: new Date(), 
        updated_at: new Date() 
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    // Remove todos os dados inseridos nesta tabela
    await queryInterface.bulkDelete('categories', null, {});
  }
};