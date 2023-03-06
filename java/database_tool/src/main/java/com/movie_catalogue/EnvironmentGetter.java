package com.movie_catalogue;

import io.github.cdimascio.dotenv.Dotenv;

/**
 * Used to get the environment variables from a .env file.
 * 
 * @author Mathieu Laramée Pelosse
 */
public class EnvironmentGetter {
    // Add a .env file at the root of the project (i.e, movie-catalogue/.env)
    private Dotenv dotenv;

    public EnvironmentGetter() {
        try {
            this.dotenv = Dotenv.load();
            System.out.println(".env successfully loaded.");
        } catch (Exception e) {
            System.out.println(".env failed to load.");
            e.printStackTrace();
        }
    }

    public String getAtlasUri() {
        return dotenv.get("ATLAS_URI");
    }

    public String getDbName() {
        return dotenv.get("JAVA_DB");
    }

    public String getColName() {
        return dotenv.get("JAVA_COL");
    }
}
