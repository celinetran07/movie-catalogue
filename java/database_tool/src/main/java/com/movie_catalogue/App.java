package com.movie_catalogue;

import java.util.Scanner;

/**
 * Hello world!
 *
 */
public class App {
    public static void main( String[] args ) {
        Controller controller;
        String userInput;
        Scanner reader = new Scanner(System.in);

        System.out.println("Welcome to the Movie Upload Tool:");
        
        System.out.println("Enter filepath: ");
        userInput = reader.nextLine();
        controller = new Controller(userInput);
        do {
            userInput = reader.nextLine().toLowerCase();

        } while (!userInput.equals("exit"));
        System.out.println("Thank for using this tool.");
    }
}
