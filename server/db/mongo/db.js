require('dotenv').config();
const { MongoClient } = require('mongodb');

/**
 * Create .env at root of server before using.
 * .env must include:
 *    ATLAS_URI
 *    DB_NAME
 */
const dbUrl = process.env.ATLAS_URI;
const dbName = process.env.DB_NAME;
let instance;

/**
 * Main database object. Used to connect and interact with database.
 * 
 * @author Mathieu Laramée Pelosse
 */
class Database {
    constructor() {
        // Ensure that singleton instance is created.
        if (!instance) {
            instance = this;
            this.client = new MongoClient(dbUrl);
            this.client.connect();
            this.db = this.client.db(dbName);
        }
        return instance;
    }


    /** 
     * Upload a single object to the database.
     * @author Harout Dabbaghian
     * @param {Object} data Object to be uploaded to the database.
     * @param {string} collName Name of the collection.
     * @returns {Promise} Promise object represents the result of the upload.
     */

    async upload(data, collName) {
            try {
                console.log("Starting data upload.")
                const collection = this.db.collection(collName);
                // Start and delta used to track elapsed time during upload.
                const insertResult = await collection.insertOne(data);
                console.log("Data upload complete.")
            } catch (e) {
                console.log(e);
            }
        }
        /**
         * Close the database connection.
         * 
         * @author Mathieu Laramée Pelosse
         */
    async close() {
        await instance.client.close();
        instance = null;
    }
}

module.exports = Database;
