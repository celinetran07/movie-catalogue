package com.movie_catalogue.file_reader;

import java.io.File;
import java.io.IOException;
import java.util.List;

import org.junit.Assert;
import org.junit.Test;


public class CsvReaderTest {
    
    /**
     * Test if correctly formatted CSV will yield the appropriate response.
     */
    @Test
    public void ReadFileTest() throws IOException {
        File file = new File("./src/test/resources/test_file.csv");
        FileReader reader = new CsvReader();

        List<String> result = reader.read(file.getAbsolutePath());
        Assert.assertTrue(result.get(0).equals("2014-11-22,Penguins of Madagascar,\"Skipper, Kowalski, Rico and Private join forces with undercover organization The North Wind to stop the villainous Dr. Octavius Brine from destroying the world as we know it.\",101.144,3392,6.5,en,\"Family, Animation, Adventure, Comedy\",https://image.tmdb.org/t/p/original/dXbpNrPDZDMEbujFoOxmMNQVMHa.jpg"));
        Assert.assertTrue(result.get(2).equals("2022-02-18,Pursuit,\"Detective Breslin crosses paths with Calloway, a ruthless hacker desperate to find his wife, who has been kidnapped by a drug cartel. When Calloway escapes police custody, Breslin joins forces with a no-nonsense female cop to reclaim his prisoner. But is Calloway’s crime-boss father somehow involved in this explosive situation?\",1500.523,16,5.9,en,\"Action, Crime, Thriller\",https://image.tmdb.org/t/p/original/wYihSXWYqN8Ejsdut2P1P0o97N0.jpg"));
    }
}
