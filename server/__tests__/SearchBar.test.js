const request = require('supertest');
const app = require('../app.js');

describe('GET /search/The Batman', () => {
    test('Checks if "/search/The" API will not be null with a 200 status and return the movie details of \"The Batman\" movie.', async() => {
        const response = await request(app).get("/search/The");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);
        expect(response.text).toEqual("[{\"Title\":\"The Batman\",\"Release_Date\":\"2022-03-01\",\"Overview\":\"In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his...\",\"Vote_Average\":8.1,\"Original_Language\":\"en\",\"Genre\":\"Crime, Mystery, Thriller\"}]");
    })
})