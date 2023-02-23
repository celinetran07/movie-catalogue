const request = require('supertest');
const app = require('../app.js');

/**
 * testing to see if the "/details/The Batman" API will not be null with a 200 status and return the movie details
*/


describe('GET /details/The Batman', () => {
    test('testing not null /details/The Batman', async() => {
        const response = await request(app).get("/details/The Batman");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);    
        expect(response.text).toEqual("{\"Title\":\"The Batman\",\"Release_Date\":\"2022-03-01\",\"Overview\":\"In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his...\",\"Vote_Average\":8.1,\"Original_Language\":\"en\",\"Genre\":\"Crime, Mystery, Thriller\"}");
    })
})
