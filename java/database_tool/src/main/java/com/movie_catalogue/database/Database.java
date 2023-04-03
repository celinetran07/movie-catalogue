package com.movie_catalogue.database;

import static com.mongodb.MongoClientSettings.getDefaultCodecRegistry;
import static org.bson.codecs.configuration.CodecRegistries.fromProviders;
import static org.bson.codecs.configuration.CodecRegistries.fromRegistries;

import java.util.ArrayList;
import java.util.List;

import org.bson.Document;
import org.bson.codecs.configuration.CodecProvider;
import org.bson.codecs.configuration.CodecRegistry;
import org.bson.codecs.pojo.PojoCodecProvider;
import org.bson.conversions.Bson;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.model.Filters;
import com.mongodb.client.result.DeleteResult;
import com.mongodb.client.result.InsertManyResult;
import com.movie_catalogue.EnvironmentGetter;
import com.movie_catalogue.movie.Movie;

/**
 * Creates a database object that can be used to get and store items.
 * 
 * @author Mathieu Laramée Pelosse
 */
public class Database {
    // Used to pass POJO to Mongo.
    CodecProvider pojoCodecProvider = PojoCodecProvider.builder().automatic(true).build();
    CodecRegistry pojoCodecRegistry = fromRegistries(getDefaultCodecRegistry(), fromProviders(pojoCodecProvider));

    private EnvironmentGetter env = new EnvironmentGetter();
    private String databaseName;
    private String collectionName;

    /**
     * Default constructor will use environment variables for the database.
     */
    public Database() {
        // Check if the environment variables exist.
        if (env.getDbName() == null || env.getColName() == null)
            throw new IllegalArgumentException("JAVA_DB or JAVA_COL does not exist in .env");
        // Get and assign environment variables.
        this.databaseName = env.getDbName();
        this.collectionName = env.getColName();
    }

    /**
     * Default constructor can be overidden by providing a database name and collection name.
     */
    public Database(String databaseName, String collectionName) {
        this.databaseName = databaseName;
        this.collectionName = collectionName;
    }

    /**
     * Inserts a list of movies into the database.
     * 
     * @param List<Movie> movies A list of movies to insert into the database.
     */
    public InsertManyResult upload(List<Movie> movies) {
        // Result of insert
        InsertManyResult result = null;
        // Try resource helps with cleanup after the resource is done being used.
        try (MongoClient mongoClient = MongoClients.create(env.getAtlasUri())) {
            // Connect to the database and collection
            MongoDatabase db = mongoClient.getDatabase(this.databaseName).withCodecRegistry(pojoCodecRegistry);
            MongoCollection<Movie> collection = db.getCollection(this.collectionName, Movie.class);

            // If there are any movies to add, they will be added.
            movies = filter(movies);
            if (!movies.isEmpty())
                result = collection.insertMany(movies);

            return result;
        }
    }

    /**
     * Remove a single movie based on title.
     * 
     * @param String title of the movie that will be removed.
     */
    public void remove(String title) {
        // Try resource helps with cleanup after the resource is done being used.
        try (MongoClient mongoClient = MongoClients.create(env.getAtlasUri())) {
            // Connect to the database and collection.
            MongoDatabase db = mongoClient.getDatabase(this.databaseName);
            MongoCollection<Document> collection = db.getCollection(this.collectionName);
            // What will be removed.
            Bson query = Filters.eq("title", title);
            DeleteResult result = collection.deleteOne(query);

            System.out.println(result.getDeletedCount() +" documents were deleted.");
        }
    }

    /**
     * Get all movies currently stored in the database.
     * 
     * @return A list made up of all movies in the database.
     */
    public List<Movie> getMovies() {
        try (MongoClient mongoClient = MongoClients.create(env.getAtlasUri())) {
            MongoDatabase db = mongoClient.getDatabase(this.databaseName).withCodecRegistry(pojoCodecRegistry);
            MongoCollection<Movie> collection = db.getCollection(this.collectionName, Movie.class);
            // Create the list that will be populated.
            List<Movie> dbMovies = new ArrayList<>();
            collection.find().into(dbMovies);
            return dbMovies;
        }
    }

    /**
     * Remove all movies that are currently in the database from the list.
     * 
     * @param List<Movie> movies A list of movies that needs to be filtered.
     * @return A filtered list of movies containing only movies that are not in the database.
     */
    private List<Movie> filter(List<Movie> movies) {
        // Get the movies in the database.
        List<Movie> dbMovies = getMovies();
        // Temporary list of movies that will be removed.
        List<Movie> remove = new ArrayList<Movie>();
        for (Movie movie : movies) {
            // Check if two movies have the same poster image.
            if (dbMovies.stream().anyMatch(o -> movie.imageUrl.equals(o.imageUrl)))
                remove.add(movie);
        }
        movies.removeAll(remove);
        return movies;
    }
}
