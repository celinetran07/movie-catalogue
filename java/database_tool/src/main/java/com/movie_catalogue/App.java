package com.movie_catalogue;

import java.util.Scanner;

/**
 * Main application class. Handles user input into CLI.
 *
 * @author Mathieu Laramée Pelosse
 */
public class App {
    private static Controller controller = new Controller();

    public static void main( String[] args ) {
        String userInput;
        Scanner reader = new Scanner(System.in);
        String response;

        System.out.println("\nWelcome to the Movie Upload Tool:");
        // Action loop.
        do {
            System.out.println("[ 1 ] Select file to read movies from");
            System.out.println("[ 2 ] Display movies from database");
            if (controller.getFileSelected()) {
                System.out.println("[ 3 ] Display movies from file");
                System.out.println("[ 4 ] Upload local movies to database\n");
            }
            System.out.println("Type 'exit' to exit.");
            userInput = reader.nextLine().toLowerCase();
            response = controller.manageResponse(userInput, reader);
            System.out.println(response);
        } while (!userInput.equals("exit"));

        // Clean-up.
        reader.close();
    }

}
