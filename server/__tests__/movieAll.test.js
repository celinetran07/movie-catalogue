const request = require('supertest');
const app = require('../app.js');

/**
 * testing to see if the "/details/The Batman" API will not be null with a 200 status and return the movie details
*/
describe('GET /movies', () => {
    test('testing all movies route', async() => {
        const response = await request(app).get("/movies");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        // Parse the array.
        const json = JSON.parse(response.text);
        // Check to see at least 100 movies exist.
        expect(json.length).toBeGreaterThan(100);
    })
})