    // index.js
    const express = require('express');
    const Redis = require('ioredis');

    const app = express();
    const port = process.env.PORT || 3000;

    const redisHost = process.env.REDIS_HOST || 'db';
    const redisPort = process.env.REDIS_PORT || 6379;

    const redis = new Redis({
      host: redisHost,
      port: redisPort,
    });

    redis.on('connect', () => console.log('Connected to Redis'));
    redis.on('error', (err) => console.error('Redis Error:', err));

    app.get('/', async (req, res) => {
      const views = await redis.get('page_views');
      await redis.incr('page_views');
      res.send(`Page views: ${views}`);
    });

    app.listen(port, () => {
      console.log(`Node.js app listening on port ${port}`);
    });