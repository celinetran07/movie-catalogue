const request = require('supertest');
const app = require('../app')
import { fetchMovie } from '../../client/src/SearchBar';

global.fetch = jest.fn(() => Promise.resolve({
    json: () => Promise.resolve({ title: "The Batman" })
}));
it("gets the right movie", async() => {
    const movie = fetchMovie("the");
    expect(movie).toEqual("The Batman");

})