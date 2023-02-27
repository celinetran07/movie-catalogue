package com.movie_catalogue;

import java.io.File;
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
        File file = new File(path);
        this.path = file.getAbsolutePath();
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

    /**
     * Return the next movieAmnt movies depending on pageIndex.
     * 
     * @param pageIndex Index of the page to display.
     * @param movieAmnt Amount of movies to display per page.
     * @return List<Movie> sublist representing desired page.
     */
    private List<Movie> paginate(int pageIndex, int movieAmnt, List<Movie> movies) {
        int high = pageIndex * movieAmnt;
        int low = high - movieAmnt;
        return movies.subList(low, high - 1);
    }

    /**
     * Create a string containing the appropriate amount of movies for pagination display.
     * 
     * @param pageIndex Index of the page to display.
     * @param movieAmnt Amount of movies to display per page.
     * @param local To use the local file, use true.
     * @return String
     */
    public String printPagination(int pageIndex, int movieAmnt, boolean local) {
        String str = "";
        String listName = "Database";
        List<Movie> movies;
        // Select the correct collection to display from.
        if (local) {
            movies = getLocalMovies();
            listName = "Local File";
        } else
            movies = getDbMovies();
        // Printing    
        str += "Movies from "+ listName;
        str += "Showing "+ movieAmnt +" movies per page:\n";
        for (Movie movie : paginate(pageIndex, movieAmnt, movies))
            str += movie;
        str += "Page: ["+ pageIndex +"]";
        return str;
    }

    /**
     * Upload all movies in specified file to database.
     */
    public void uploadMovies() {
        this.database.upload(this.getLocalMovies());
    }
}
