package com.movie_catalogue.database;

import java.util.ArrayList;
import java.util.List;

import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;

import com.mongodb.client.result.InsertManyResult;
import com.movie_catalogue.movie.Movie;


public class DatabaseTest {
    private Database db;
    private Movie movie = new Movie("The Test", "2023-03-27", "A movie about tests", 9.9, "Action, Drama", "https://junit.org/junit5/assets/img/junit5-logo.png");

    @Before
    public void setup() {
        this.db = new Database("MovieTests", "tests");
    }

    /**
     * Check to see if a movie can be uploaded to the database.
     * Test will fail if movie is already present.
     */
    @Test
    public void UploadTest() {
        List<Movie> movies = new ArrayList<Movie>();
        movies.add(movie);

        InsertManyResult result = this.db.upload(movies);

        Assert.assertEquals(1, result.getInsertedIds().size());

        this.db.remove("The Test");
    }

    /**
     * Check if a list of movies is returned from the database.
     */
    @Test
    public void GetMoviesTest() {
        List<Movie> movies = new ArrayList<Movie>();
        movies.add(movie);
        this.db.upload(movies);
        
        List<Movie> result = this.db.getMovies();

        Assert.assertEquals("The Test", result.get(0).title);

        this.db.remove("The Test");
    }

    /**
     * Check to see if all movies have been removed from the test database.
     * Test will fail if other movies have been added to the test collection.
     */
    @Test
    public void RemoveTest() {
        List<Movie> movies = new ArrayList<Movie>();
        movies.add(movie);
        this.db.upload(movies);

        db.remove("The Test");

        Assert.assertEquals(0, this.db.getMovies().size());
    }
}
