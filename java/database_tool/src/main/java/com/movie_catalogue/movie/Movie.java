package com.movie_catalogue.movies;

import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.text.ParseException;
import java.text.SimpleDateFormat;

public class Movie {
    public String title;
    public Date release_date;
    public String overview;
    public double vote_average;
    public List<String> genre;
    public String imageUrl;

    // Required for MongoDB.
    public Movie() {}

    public Movie(String title, Date release_date, String overview, double vote_average, List<String> genre, String imageUrl) {
        this.title = title;
        this.release_date = release_date;
        this.overview = overview;
        this.vote_average = vote_average;
        this.genre = genre;
        this.imageUrl = imageUrl;
    }

    public Movie(String title, String release_date, String overview, double vote_average, String genre, String imageUrl) {
        this.title = title;
        this.release_date = toDate(release_date);
        this.overview = overview;
        this.vote_average = vote_average;
        this.genre = toStringList(genre);
        this.imageUrl = imageUrl;
    }

    private Date toDate(String dateStr) {
        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd");
        try {
            return formatter.parse(dateStr);
        } catch(ParseException e) {
            throw new IllegalArgumentException("An error has occured while parsing a date: "+ e.getMessage());
        }
    }

    private List<String> toStringList(String str) {
        return Arrays.asList(str.split(","));
    }

    public String toString() {
        String str = "Title: "+ this.title 
            +"\nRelease Date: "+ this.release_date 
            +"\nOverview: "+ this.overview 
            +"\nVote Average: "+ this.vote_average 
            +"\nGenre: "+ getGenreString()
            +"\nImage URL: "+ this.imageUrl;
        return str;
    }

    private String getGenreString() {
        String genreString = "[ ";
        for (String str : this.genre)
            genreString += str +",";
        genreString += " ]";
        return genreString;
    }
}
