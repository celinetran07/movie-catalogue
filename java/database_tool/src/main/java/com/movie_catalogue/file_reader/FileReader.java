package com.movie_catalogue.file_reader;

import java.io.IOException;
import java.util.List;

/**
 * Interface for FileReader classes.
 * 
 * @author Mathieu Laramée Pelosse
 */
public interface FileReader {
    List<String> read(String path) throws IOException;
}
