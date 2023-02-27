package com.movie_catalogue;

import java.util.Scanner;

/**
 * Hello world!
 *
 */
public class App {
    private static Controller controller = new Controller();

    public static void main( String[] args ) {
        String userInput;
        Scanner reader = new Scanner(System.in);
        String response;

        System.out.println("Welcome to the Movie Upload Tool:");
        do {
            System.out.println("[ 1 ] Select file to read movies from\n");
            System.out.println("[ 2 ] Display movies from database\n");
            if (controller.getFileSelected()) {
                System.out.println("[ 3 ] Display movies from file\n");
                System.out.println("[ 4 ] Upload local movies to database\n");
            }
            userInput = reader.nextLine().toLowerCase();
            response = controller.manageResponse(userInput, reader);
            System.out.println(response);
            System.out.println("Type 'exit' to exit.");
        } while (!userInput.equals("exit"));

        reader.close();
    }

}
