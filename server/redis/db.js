const redis = require('redis');
const { promisify } = require('util');
const dotenv = require('dotenv');

dotenv.config();

let instance;

class RedisClient {
  constructor() {
    if (!instance) {
      instance = this;
      const redisURL = "redis://default:mhWLpds1uabw2RFiIGMJ10fmcXXQj6Ee@redis-14667.c246.us-east-1-4.ec2.cloud.redislabs.com:14667";
      this.client = redis.createClient({ url: redisURL });
      this.client.connect();
      this.client.on('error', (err) => console.log('Redis error:', err));
      this.client.on('ready', () => console.log('Redis connected'));
      this.getAsync = promisify(this.client.get).bind(this.client);
      this.setAsync = promisify(this.client.set).bind(this.client);
      this.delAsync = promisify(this.client.del).bind(this.client);
    }
    return instance;
  }

  async close() {
    await instance.client.quit();
    instance = null;
  }
}

module.exports = RedisClient;
