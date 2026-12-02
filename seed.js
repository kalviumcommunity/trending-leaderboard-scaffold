
// seed.js — load 100 fake posts into the leaderboard.

import { redis } from "./leaderboard.js";

async function seed() {
  await redis.del("trending:posts");

  // Create one pipeline
  const pipeline = redis.pipeline();

  // Create 100 posts
  for (let i = 1; i <= 100; i++) {
    const id = "post:" + i;

    // Store post title and author in a hash
    pipeline.hset(
      id + ":meta",
      "title",
      "Post number " + i,
      "author",
      "@user" + i
    );

    // Store post ID and random score in sorted set
    const score = Math.floor(Math.random() * 50);

    pipeline.zadd("trending:posts", score, id);
  }

  // Execute all 200 commands together
  await pipeline.exec();

  console.log("Seeded 100 posts.");

  redis.disconnect();
}

seed();
