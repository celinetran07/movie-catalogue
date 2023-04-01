const request = require('supertest');
const app = require('../../app.js');

/**
 * Test the to see if the genre endpoint returns anything.
 */
describe('GET /movies/genre', () => {
    test('Test the /genres API endpoint', async() => {
        const response = await request(app).get("/movies/genres");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("Action");
    });
});
