const request = require('supertest');
const app = require('../src/app'); 
const { sequelize } = require('../src/models'); 

describe('Teste de Integração: Categorias', () => {
  
  //Jest a fecha a porta ao sair
  afterAll(async () => {
    await sequelize.close(); 
  });

  it('Deve listar as categorias com paginação e retornar status 200', async () => {
    const response = await request(app).get('/v1/category/search?limit=2&page=1');

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('data');
    expect(response.body).toHaveProperty('total');
    expect(response.body).toHaveProperty('limit', 2);
    expect(response.body).toHaveProperty('page', 1);
  });

});