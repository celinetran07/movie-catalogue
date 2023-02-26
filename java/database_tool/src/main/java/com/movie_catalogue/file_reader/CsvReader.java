package com.movie_catalogue.file_reader;

import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.LinkedList;
import java.util.List;

/**
 * Used to read a CSV file into a List<String>.
 * 
 * @author Mathieu Laramée Pelosse
 */
public class CsvReader implements FileReader {

    /**
     * Read a CSV file into a list of strings representing each line.
     * 
     * @param List<String> List of strings representing each of the file's lines.
     */
    public List<String> read(String filePath) throws IOException {
        LinkedList<String> content = new LinkedList<String>();
        // Path of the file that will be read.
        Path path = Paths.get(filePath);
        
        // Use try with resource to help with cleanup.
        try (BufferedReader reader = Files.newBufferedReader(path)) {
            String line;
            // Only read until the line is null (meaning the end of the file).
            while ((line = reader.readLine()) != null) {
                content.add(line);
            }
            // Remove the first line containing the column headers.
            content.removeFirst();
            return content;
        } catch (IOException e) {
            throw new IOException("An error has occured while reading "+ filePath +": "+ e.getMessage());
        }
    }
}
