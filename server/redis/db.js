const redis = require('redis');
const { promisify } = require('util');
const dotenv = require('dotenv');

dotenv.config();

const redisURL = process.env.REDIS_URL;
let instance;

class RedisClient {
  constructor() {
    if (!instance) {
      instance = this; 
      this.client = redis.createClient({ url: redisURL });
      this.client.connect();
      this.client.on('error', (err) => console.log('Redis error:', err));
      this.client.on('ready', () => console.log('Redis connected'));
    }
    return instance;
  }

  async close() {
    await instance.client.quit();
    instance = null;
  }
}

module.exports = RedisClient;
