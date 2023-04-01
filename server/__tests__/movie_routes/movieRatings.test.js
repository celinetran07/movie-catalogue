const request = require('supertest');
const app = require('../../app.js');

/**
 * Test the to see if the ratings for a movie can be gotten.
 */
describe('GET /movies', () => {
    test('testing rating route', async() => {
        const response = await request(app).get("/rating/ratings/641cd412a2600106e362672e");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("\"avgRating\":4");
    });
});
