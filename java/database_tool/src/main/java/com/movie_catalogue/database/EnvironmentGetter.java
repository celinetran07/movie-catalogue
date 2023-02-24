package com.movie_catalogue.database;

import io.github.cdimascio.dotenv.Dotenv;

public class EnvironmentGetter {
    // Add a .env file at the root of the project (movie-catalogue/.env)
    private Dotenv dotenv = Dotenv.load();

    public String getAtlasUri() {
        return dotenv.get("ATLAS_URI");
    }
}
