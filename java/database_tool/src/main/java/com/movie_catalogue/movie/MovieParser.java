package com.movie_catalogue.movie;

import java.util.ArrayList;
import java.util.List;

/**
 * Parse strings into movie objects.
 * 
 * @author Mathieu Laramée Pelosse
 */
public class MovieParser {

    /**
     * Parse a list of strings into a list of movies.
     * 
     * @param movieStrings List of strings representing movies.
     * @return List<Movie>
     */
    public List<Movie> parseMovies(List<String> movieStrings) {
        List<Movie> movies = new ArrayList<Movie>();
        for (String str : movieStrings) {
            String[] row = getRowValues(str);
            // Create the movie from the string.
            movies.add(new Movie(row[1], row[0], row[2].replaceAll("\"", ""), Double.parseDouble(row[5]), row[7], row[8]));
        }
        return movies;
    }

    /**
     * Separate the string into an array of strings for each column of the movie.
     * 
     * @param str String representing a movie.
     * @return String[] with each field of the movie.
     */
    private String[] getRowValues(String str) {
        return str.split(",(?=([^\"]*\"[^\"]*\")*(?![^\"]*\"))");
    }
}
