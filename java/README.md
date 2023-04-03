## Java Database Tool
### Java Tool Prerequisites
- Built using Java 18.0.1
- IDE that supports running Java code
- Maven

### Java Application Features
- CLI
- Select a file that can be uploaded to the database
- Only upload movies that are not already in the database (currently based off of `imageUrl` field)
- Paginated display of movies in Database and local movies (if a file has been selected)
- Ability to insert movies into the database from a local CSV file

### Document Preparation
- The document from the [Kaggle Dataset](https://www.kaggle.com/datasets/disham993/9000-movies-dataset) must be modified:
  - Remove lines 1110 - 1120
  - Remove lines 820 and 821

  These lines are not correctly formatted and will break the tool
- The tool accept CSV files with the following header and categories:

  `Release_Date,Title,Overview,Popularity,Vote_Count,Vote_Average,Original_Language,Genre,Poster_Url`
- Example of a data entry:

  `2021-12-15,Title,"Overview",1000.00,1000.00,1.0,en,"Action, Adventure, Science Fiction",https://image.jpg`

### Usage
1. Open the project in your preferred IDE.
2. Add a .env file at `database_tool/.env` containing:
    - `JAVA_DB`: The name of the MongoDB that will hold the movies
    - `JAVA_COL`: The name of the MongoDB collection that will hold the movies
    - `ATLAS_URI`: Your connection URI from MongoDB Atlas
3. Run Maven lifecycle methods:
    - clean
    - package
4. Launch the application.
5. The CLI menu will guide you for the rest.