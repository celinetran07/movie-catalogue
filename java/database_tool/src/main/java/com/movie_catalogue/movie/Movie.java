package com.movie_catalogue.movie;

import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.text.ParseException;
import java.text.SimpleDateFormat;

/**
 * Data class for Movie objects.
 * 
 * @author Mathieu Laramée Pelosse
 */
public class Movie {
    public String title;
    public Date release_date;
    public String overview;
    public double vote_average;
    public List<String> genre;
    public String imageUrl;

    /**
     * Default constructor required for MongoDB to map documents to POJO.
     */
    public Movie() {}

    /**
     * Constructor that takes a list of genres.
     */
    public Movie(String title, Date release_date, String overview, double vote_average, List<String> genre, String imageUrl) {
        this.title = title;
        this.release_date = release_date;
        this.overview = overview;
        this.vote_average = vote_average;
        this.genre = genre;
        this.imageUrl = imageUrl;
    }

    /**
     * Constructor that takes a string of genres.
     */
    public Movie(String title, String release_date, String overview, double vote_average, String genre, String imageUrl) {
        this.title = title;
        this.release_date = toDate(release_date);
        this.overview = overview;
        this.vote_average = vote_average;
        this.genre = toStringList(genre);
        this.imageUrl = imageUrl;
    }

    /**
     * Converts a date string in form yyyy-MM-dd into a Date.
     * 
     * @param dateStr String of a date in the form yyyy-MM-dd.
     * @return Date object
     */
    private Date toDate(String dateStr) {
        // Formatter that reflects the incoming string pattern.
        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd");
        try {
            return formatter.parse(dateStr);
        } catch(ParseException e) {
            throw new IllegalArgumentException("An error has occured while parsing a date: "+ e.getMessage());
        }
    }

    /**
     * Convert a comma-separated list into a list object.
     * 
     * @param str String representing a comma-separated list.
     * @return A list of strings.
     */
    private List<String> toStringList(String str) {
        List<String> genres = Arrays.asList(str.split(","));
        return cleanGenres(genres);
    }

    /**
     * Clean the genre strings individually
     * 
     * @return A list of Strings
     */
    private List<String> cleanGenres(List<String> genres) {
        for (int i = 0; i < genres.size(); i++) {
            genres.set(i, genres.get(i).replaceAll("^\\s|\"", ""));
        }

        for (String str : genres)
            System.out.println(str);

        return genres;
    }

    /**
     * Create a string out of a movie object.
     * @return String representing the movie.
     */
    public String toString() {
        String str = "Title: "+ this.title 
            +"\nRelease Date: "+ this.release_date 
            +"\nOverview: "+ this.overview 
            +"\nVote Average: "+ this.vote_average 
            +"\nGenre: "+ getGenreString()
            +"\nImage URL: "+ this.imageUrl 
            +"\n";
        return str;
    }

    /**
     * Returns a string representation of a list of strings.
     * @return String
     */
    private String getGenreString() {
        String genreString = "[ ";
        // Loop over each genre and add to string.
        for (String str : this.genre)
            genreString += str +",";
        genreString += " ]";
        return genreString;
    }
}
