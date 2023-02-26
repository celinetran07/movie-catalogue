package com.movie_catalogue;

import java.io.IOException;
import java.util.List;

import com.movie_catalogue.database.Database;
import com.movie_catalogue.file_reader.CsvReader;
import com.movie_catalogue.file_reader.FileReader;
import com.movie_catalogue.movie.Movie;
import com.movie_catalogue.movie.MovieParser;

/**
 * Handle all business logic for the application.
 *  
 * @author Mathieu Laramée Pelosse
 */
public class Controller {
    private Database database = new Database();
    private String path;

    private List<Movie> localMovies;
    private List<Movie> dbMovies;

    public Controller(String path) {
        this.path = path;
    }

    /**
     * Read from a file and parse into a list of movies.
     * 
     * @return List<Movie>
     */
    private List<Movie> getLocalMovies() {
        if (this.localMovies == null) {
            try {
                MovieParser parser = new MovieParser();
                FileReader reader = new CsvReader();
                this.localMovies = parser.parseMovies(reader.read(this.path));
            } catch (IOException e) {
                System.err.println(e.getMessage());
            }
        }
        return this.localMovies;
    }

    /**
     * Get all movies stored in the database.
     * 
     * @return List<Movie>
     */
    private List<Movie> getDbMovies() {
        if (this.dbMovies == null)
            this.dbMovies = this.database.getMovies();
        return this.dbMovies;
    }
}
