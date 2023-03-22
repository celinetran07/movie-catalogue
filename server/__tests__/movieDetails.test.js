const request = require('supertest');
const app = require('../app.js');

/**
 * testing to see if the "/details/The Batman" API will not be null with a 200 status and return the movie details
*/


describe('GET /details/The Batman', () => {
    test('testing not null /details/The Batman', async() => {
        const response = await request(app).get("/movies/details/63f81c42864b4c5fb2c811a7");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);    
    })
})
