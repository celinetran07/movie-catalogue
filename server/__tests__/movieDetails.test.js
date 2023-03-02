const request = require('supertest');
const app = require('../app.js');

/**
 * testing to see if the "/details/The Batman" API will not be null with a 200 status and return the movie details
*/


describe('GET /details/The Batman', () => {
    test('testing not null /details/The Batman', async() => {
        const response = await request(app).get("/movies/details/The Batman");
        expect(response).not.toBeNull();
        expect(response.statusCode).toBe(200);    
        expect(response.text).toEqual("[{\"_id\":\"63f81c42864b4c5fb2c811a8\",\"genre\":[\"\\\"Crime\",\" Mystery\",\" Thriller\\\"\"],\"imageUrl\":\"https://image.tmdb.org/t/p/original/74xTEgt7R36Fpooo50r9T25onhq.jpg\",\"overview\":\"In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.\",\"release_date\":\"2022-03-01T05:00:00.000Z\",\"title\":\"The Batman\",\"vote_average\":8.1}]");
    })
})
