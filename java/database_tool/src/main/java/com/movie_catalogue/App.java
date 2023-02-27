package com.movie_catalogue;

import java.util.Scanner;

/**
 * Hello world!
 *
 */
public class App {
    private static Controller controller;
    public static void main( String[] args ) {
        String userInput;
        Scanner reader = new Scanner(System.in);

        System.out.println("Welcome to the Movie Upload Tool:");

            System.out.println("Enter filepath: ");
            userInput = reader.nextLine();
            controller = new Controller(userInput);
        do {
            userInput = reader.nextLine().toLowerCase();

        } while (!userInput.equals("exit"));

        reader.close();
    }
}
