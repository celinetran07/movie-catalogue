const request = require('supertest');
const app = require('../app.js');

describe('GET /search/After Yang', () => {
	test('Checks if "/search/after y" API will not be null with a 200 status and return the movie details of \"After Yang\" movie.', async () => {
		jest.setTimeout(60000);
        const response = await request(app).get("/movies/search/after y");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toEqual("[{\"_id\":\"63f81c43864b4c5fb2c8166f\",\"imageUrl\":\"https://image.tmdb.org/t/p/original/qjEuDeKOhA7JqaaqhLSfoS9titb.jpg\",\"title\":\"After Yang\"}]");
    })
})