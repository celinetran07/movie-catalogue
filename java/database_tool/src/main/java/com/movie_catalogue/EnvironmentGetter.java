package com.movie_catalogue;

import io.github.cdimascio.dotenv.Dotenv;

public class EnvironmentGetter {
    // Add a .env file at the root of the project (movie-catalogue/.env)
    private Dotenv dotenv = Dotenv.load();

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
