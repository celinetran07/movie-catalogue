package com.movie_catalogue;

import com.movie_catalogue.database.Database;
import com.movie_catalogue.file_reader.CsvReader;
import com.movie_catalogue.file_reader.FileReader;
import com.movie_catalogue.movie.MovieParser;

public class Controller {
    private Database database = new Database();
    private FileReader reader = new CsvReader();
    private MovieParser parser = new MovieParser();
    private String path;

    public Controller(String path) {
        this.path = path;
    }

    
}
