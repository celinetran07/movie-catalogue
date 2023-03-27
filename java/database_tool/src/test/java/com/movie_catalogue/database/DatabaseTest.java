package com.movie_catalogue.database;

import static org.junit.Assert.*;

import java.util.ArrayList;
import java.util.List;

import org.bson.BsonType;
import org.bson.BsonValue;
import org.bson.conversions.Bson;
import org.junit.Assert;
import org.junit.Before;
import org.junit.Test;

import com.mongodb.client.result.InsertManyResult;
import com.movie_catalogue.movie.Movie;


public class DatabaseTest {
    private Database db;
    private Movie movie = new Movie("The Test", "2023-03-27", "A movie about tests", 9.9, "Action, Drama", "https://junit.org/junit5/assets/img/junit5-logo.png");
    private String movie_id;

    @Before
    public void setup() {
        this.db = new Database("MovieTests", "tests");
    }

    /**
     * Check to see if a movie can be uploaded to the database.
     */
    @Test
    public void UploadTest() {
        List<Movie> movies = new ArrayList<Movie>();
        movies.add(movie);

        InsertManyResult result = this.db.upload(movies);
        movie_id = result.getInsertedIds().get(0).asObjectId().getValue().toString();

        Assert.assertEquals(result.getInsertedIds().size(), 1);
    }
}
