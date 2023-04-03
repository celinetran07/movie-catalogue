# Movie Catalogue
**Team:**
- Mathieu Laramée Pelosse
- Mate Barabas
- Harout Dabbaghian
- Amina Turdalieva
- Céline Tran

# Sprint 1
## Main Web Application
### Main Application Features
- Display all movies
- Search all movies based on keyword
- GET Api to get all movies title and imageURL
- GET api to get specific movie info when hovering over them ( title: 1, overview: 1, release_date: 1, vot)e_average: 
- GET api to get all the details of specific movies (title, overview, release_date, genre, average_vote)
- GET api for searching movies by title (title, imageURL)

### Main Application Known Bugs
- Very heavy to get all movies
- Bugs surrounding Carousel and Hover features for movies
- Search API can be improved, for now it fetches the whole db and then checks if the title contains the substring entered by the user(heavy and slow computation). Could be improved to fetch only the movies that contain the substring in db directly through a regex expression.
- CSS not done yet

## Java Database Tool
- Check the following [README](./java/README.md)

# Sprint 2
## Frontend
- Google-Auth setup on client-side

## Backend
- GitLab pipeline deploys to different environments based on branch name
- Server and Client node modules are cached during build
- Client now proxies to Server for faster development

### DB
- Integrated Redis DB on server-side for faster data retrieval and improved performance

### Google Auth
- Modularized Google-Auth process on server-side for improved maintainability and code reuse
- Added new routes for Google on server-side, defining endpoints and HTTP methods for Google-related requests
- Overall enhancements to application functionality and performance, improving user experience

### Dynamic translation
- Conducted an investigation into the Translation API and created a prototype for it.

# Sprint 3
## Main Web Application
- Accessability recommendation document
- Static translation in four languages:
    - English
    - Russian
    - Armenian
    - French
- Styling and theme switching
- User-specific Watch-list
- Ability to Rate movies
- Sign-in with Google
- Fix Carousel having unexpected behaviour

## Backend
- Improve performance by using:
    - Intersection Observer
    - Fetch lower size images from [TMDB API](https://developers.themoviedb.org/3/getting-started/introduction)
- Watchlist API Routes
- Rating API Routes
- Genre API Route
- Refactoring of file-structure to improve readability

## Java Database Tool
- JUnit Tests
- Refactoring of some methods
- Small fixes for pagination
