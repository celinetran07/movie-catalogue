const request = require('supertest');
const app = require('../../app.js');

/**
 * Testing to see if the "/movies/sortVotes" API will not be null with a 200 status
 */
describe('GET /movies/sortVotes', () => {
    test('testing not null /movies/sortVotes', async() => {
        const response = await request(app).get("/movies/sortVotes/");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("vote_average");
    });
});

/**
 * Testing to see if the "/movies/sortTiles" API will not be null with a 200 status
 */
describe('GET /movies/sortTitles', () => {
    test('testing not null /movies/sortTitles', async() => {
        const response = await request(app).get("/movies/sortTitles/");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("title");
    });
});


/**
 * Testing to see if the "/movies/filter/:genre" API will not be null with a 200 status
 */
describe('GET /movies/filter/:action', () => {
    test('testing not null /movies/filter/action', async() => {
        const response = await request(app).get("/movies/filter/action");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("_id");
    });
});
