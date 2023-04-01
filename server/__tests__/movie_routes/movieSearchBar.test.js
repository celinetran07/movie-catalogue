const request = require('supertest');
const app = require('../../app.js');

/**
 * Test the search API
 */
describe('GET /search/After Yang', () => {
	test('Checks if "/search/after y" API will not be null with a 200 status and return the movie details of \"After Yang\" movie.', async () => {
		jest.setTimeout(60000);
        const response = await request(app).get("/filter/search/after y");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("[{\"_id\":\"641cd412a2600106e3626bf5\",\"imageUrl\":\"https://image.tmdb.org/t/p/original/qjEuDeKOhA7JqaaqhLSfoS9titb.jpg\",\"title\":\"After Yang\"}]");
    });
});
