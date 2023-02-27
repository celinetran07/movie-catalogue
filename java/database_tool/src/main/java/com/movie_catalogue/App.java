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

        System.out.println("Welcome to the Movie Upload Tool:");
        do {
            userInput = reader.nextLine().toLowerCase();
            controller.manageResponse(userInput, reader);
        } while (!userInput.equals("exit"));

        reader.close();
    }

}
