package com.movie_catalogue.database;

import static com.mongodb.MongoClientSettings.getDefaultCodecRegistry;
import static org.bson.codecs.configuration.CodecRegistries.fromProviders;
import static org.bson.codecs.configuration.CodecRegistries.fromRegistries;

import java.util.List;

import org.bson.codecs.configuration.CodecProvider;
import org.bson.codecs.configuration.CodecRegistry;
import org.bson.codecs.pojo.PojoCodecProvider;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.movie_catalogue.movies.Movie;

public class Database {
    CodecProvider pojoCodecProvider = PojoCodecProvider.builder().automatic(true).build();
    CodecRegistry pojoCodecRegistry = fromRegistries(getDefaultCodecRegistry(), fromProviders(pojoCodecProvider));

    private EnvironmentGetter env = new EnvironmentGetter();
    private String databaseName;
    private String collectionName;

    public Database(String databaseName, String collectionName) {
        this.databaseName = databaseName;
        this.collectionName = collectionName;
    }

    public void uploadMovies(List<Movie> movies) {
        try (MongoClient mongoClient = MongoClients.create(env.getAtlasUri())) {
            MongoDatabase db = mongoClient.getDatabase(this.databaseName).withCodecRegistry(pojoCodecRegistry);
            MongoCollection<Movie> collection = db.getCollection(this.collectionName, Movie.class);
            
            collection.insertMany(movies);
        }
    }
}
