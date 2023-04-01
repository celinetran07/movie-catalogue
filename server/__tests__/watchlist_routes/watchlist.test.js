const request = require('supertest');
const app = require('../../app.js');

/**
 * Test the Watchlist GET API endpoint
 */
describe('GET /watchlist/watchlist/:userID', () => {
	test('Checks if /watchlist/watchlist/userID returns the appropriate response', async () => {
        const response = await request(app).get("/watchlist/watchlist/test_user");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("641cd412a2600106e3626791");
    });
});
