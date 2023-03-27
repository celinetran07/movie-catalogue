package com.movie_catalogue.movie;

import java.util.ArrayList;
import java.util.List;

import org.junit.Assert;
import org.junit.Test;


public class MovieParserTest {
    
    /**
     * Test if a movie string is correctly parsed to a movie.
     */
    @Test
    public void ParseTest() {
        MovieParser parser = new MovieParser();

        List<String> movieStrings = new ArrayList<String>();
        movieStrings.add("2022-02-18,Pursuit,\"Detective Breslin crosses paths with Calloway, a ruthless hacker desperate to find his wife, who has been kidnapped by a drug cartel. When Calloway escapes police custody, Breslin joins forces with a no-nonsense female cop to reclaim his prisoner. But is Calloway’s crime-boss father somehow involved in this explosive situation?\",1500.523,16,5.9,en,\"Action, Crime, Thriller\",https://image.tmdb.org/t/p/original/wYihSXWYqN8Ejsdut2P1P0o97N0.jpg");

        List<Movie> movies = parser.parseMovies(movieStrings);
        Assert.assertTrue(movies.get(0).title.equals("Pursuit"));
    }
}
