const request = require('supertest');
const app = require('../../app.js');

let response;

beforeAll(async () => {
    response = await request(app).get("/movies/details/641cd412a2600106e362672e");
});

/**
 * Testing to see if the "/details/The Batman" API will not be null with a 200 status and return the movie details
 */
describe('GET /details/The Batman', () => {
    test('testing not null /details/The Batman', async() => {
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);    
    });
});

/**
 * Testing to see if the details API contains anything.
 */
describe('GET /details/The Batman', () => {
	test('Check if correct information is returned within the response', async () => {
        expect(response.text).toContain("The Batman");
        expect(response.text).toContain("In his second year of fighting crime,");
    });
});
