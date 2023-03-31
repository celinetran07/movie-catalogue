const request = require('supertest');
const app = require('../../app.js');

/**
 * Test to see if all movies are gotten from the /movies endpoint.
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
    });
});
