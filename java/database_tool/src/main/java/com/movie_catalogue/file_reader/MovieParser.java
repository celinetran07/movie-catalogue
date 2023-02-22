package com.movie_catalogue.file_reader;

import java.util.LinkedList;
import java.util.List;

import com.movie_catalogue.Movie;

public class MovieParser {

    public List<Movie> parseMovies(List<String> movieStrings) {
        List<Movie> movies = new LinkedList<Movie>();
        for (String str : movieStrings) {
            String[] row = getRowValues(str);
            System.out.println(str);
            movies.add(new Movie(row[1], row[0], row[2], Double.parseDouble(row[5]), row[7], row[8]));
        }
        return movies;
    }

    private String[] getRowValues(String str) {
        return str.split(",(?=([^\"]*\"[^\"]*\")*(?![^\"]*\"))");
    }
}
