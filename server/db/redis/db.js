const redis = require('redis');
const { promisify } = require('util');
const dotenv = require('dotenv');

dotenv.config();

/**
 * Create .env file in root directory and add the following:
 * REDIS_URL
 */

const redisURL = process.env.REDIS_URL;
let instance;


/**
 * Main database object. Used to connect and interact with database.
 * 
 * @author Harout Dabbaghian
 */
class RedisClient {
    constructor() {
        if (!instance) {
            instance = this;
            this.client = redis.createClient({ url: redisURL });
            this.client.connect();
            // this.client.on('error', (err) => console.log('Redis error:', err));
            // this.client.on('ready', () => console.log('Redis connected'));
        }
        return instance;
    }


    /**
     * Close the database connection.
     */
    async close() {
        await instance.client.quit();
        instance = null;
    }
}

module.exports = RedisClient;