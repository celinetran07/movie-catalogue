package com.movie_catalogue.file_reader;

import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.LinkedList;
import java.util.List;

public class CsvReader implements FileReader {

    public List<String> read(String filePath) throws IOException {
        LinkedList<String> content = new LinkedList<String>();
        Path path = Paths.get(filePath);
        
        try (BufferedReader reader = Files.newBufferedReader(path)) {
            String line;
            while ((line = reader.readLine()) != null) {
                content.add(line);
            }
            content.removeFirst();
            return content;
        } catch (IOException e) {
            throw new IOException("An error has occured while reading "+ filePath +": "+ e.getMessage());
        }
    }
}
