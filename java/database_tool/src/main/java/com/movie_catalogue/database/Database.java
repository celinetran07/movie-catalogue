package com.movie_catalogue.database;

import static com.mongodb.MongoClientSettings.getDefaultCodecRegistry;
import static org.bson.codecs.configuration.CodecRegistries.fromProviders;
import static org.bson.codecs.configuration.CodecRegistries.fromRegistries;

import java.util.ArrayList;
import java.util.List;

import org.bson.codecs.configuration.CodecProvider;
import org.bson.codecs.configuration.CodecRegistry;
import org.bson.codecs.pojo.PojoCodecProvider;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoClients;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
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

    public Database() {
        this.databaseName = env.getDbName();
        this.collectionName = env.getColName();
    }

    public Database(String databaseName, String collectionName) {
        this.databaseName = databaseName;
        this.collectionName = collectionName;
    }

    /**
     * Inserts a list of movies into the database.
     * 
     */
    public void upload(List<Movie> movies) {
        try (MongoClient mongoClient = MongoClients.create(env.getAtlasUri())) {
            MongoDatabase db = mongoClient.getDatabase(this.databaseName).withCodecRegistry(pojoCodecRegistry);
            MongoCollection<Movie> collection = db.getCollection(this.collectionName, Movie.class);
            if (!(movies = filter(movies)).isEmpty())
            collection.insertMany(filter(movies));
        }
    }

    public List<Movie> getMovies() {
        try (MongoClient mongoClient = MongoClients.create(env.getAtlasUri())) {
            MongoDatabase db = mongoClient.getDatabase(this.databaseName).withCodecRegistry(pojoCodecRegistry);
            MongoCollection<Movie> collection = db.getCollection(this.collectionName, Movie.class);

            List<Movie> dbMovies = new ArrayList<>();
            collection.find().into(dbMovies);
            return dbMovies;
        }
    }

    private List<Movie> filter(List<Movie> movies) {
        List<Movie> dbMovies = getMovies();
        List<Movie> remove = new ArrayList<Movie>();
        for (Movie movie : movies) {
            if (dbMovies.stream().anyMatch(o -> movie.imageUrl.equals(o.imageUrl)))
                remove.add(movie);
        }
        movies.removeAll(remove);
        return movies;
    }
}
