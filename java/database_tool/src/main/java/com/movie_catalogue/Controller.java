package com.movie_catalogue;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.Scanner;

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
    private boolean fileSelected = false;

    private final int MOVIE_AMNT = 10;

    /**
     * Manage user resposne from main application.
     * 
     * @param userResponse Response from System.in.
     * @param reader Scanner used to read user input.
     */
    public String manageResponse(String userResponse, Scanner reader) {
        String status = "";
        if (userResponse.equals("1")) {
            try {
                String path = reader.nextLine();
                selectFile(path);
                status = "File "+ path +" successfully selected.";
            } catch(IOException e) {
                System.err.println(e.getMessage());
            }
        } else if (userResponse.equals("2")) {
            managePagination(false, reader);
        } else if (userResponse.equals("3")) {
            managePagination(true, reader);
        } else if (userResponse.equals("4")) {
            uploadMovies();
        }
        return status;
    }

    /**
     * Manage user input during pagination.
     * 
     * @param local True for local movies, false for database.
     * @param reader Scanner to read user input.
     */
    private void managePagination(boolean local, Scanner reader) {
        int index = 1;
        String userResponse;
        do {
            System.out.println(printPagination(index, MOVIE_AMNT, local));       
            System.out.println("Enter the page number or press 'q' to exit.");
            userResponse = reader.nextLine();
            if (!userResponse.equals("q")) {
                try {
                    index = Integer.parseInt(userResponse);
                } catch(NumberFormatException e) {
                    System.out.println("Invalid entry: "+ userResponse +"\n");
                }
            }
        } while(!userResponse.equals("q"));
    }

    /**
     * File that will be read to get movies.
     * 
     * @param path Path of the file that will be read.
     */
    private void selectFile(String path) throws IOException {
        File file = new File(path);
        if (file.exists()) {
            this.path = file.getAbsolutePath();
            this.fileSelected = true;
        } else {
            // Throw exception if file is invalid.
            throw new IOException("File "+ this.path +"does not exist.");
        }
    }

    /**
     * Return boolean representing if a valid file is selected.
     */
    public boolean getFileSelected() {
        return this.fileSelected;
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
        if (high > movies.size())
            high = movies.size();
        int low = high - movieAmnt;
        return movies.subList(low, high);
    }

    /**
     * Create a string containing the appropriate amount of movies for pagination display.
     * 
     * @param pageIndex Index of the page to display.
     * @param movieAmnt Amount of movies to display per page.
     * @param local To use the local file, use true.
     * @return String
     */
    private String printPagination(int pageIndex, int movieAmnt, boolean local) {
        String str = "";
        String listName = "Database";
        List<Movie> movies;
        // Select the correct collection to display from.
        if (local) {
            movies = getLocalMovies();
            listName = "Local File";
        } else
            movies = getDbMovies();
        
        if (pageIndex < 1)
            pageIndex = 1;
        if (pageIndex * MOVIE_AMNT > movies.size())
            pageIndex = (int) Math.ceil(movies.size() / (double) MOVIE_AMNT);

        // Printing    
        str += "Movies from "+ listName;
        str += "Showing "+ movieAmnt +" movies per page:\n";
        for (Movie movie : paginate(pageIndex, movieAmnt, movies))
            str += movie +"\n";
        str += "Page: ["+ pageIndex +"]";
        return str;
    }

    /**
     * Upload all movies in specified file to database.
     */
    private void uploadMovies() {
        this.database.upload(this.getLocalMovies());
    }
}
