import { createClient } from "redis";

const redisClient = createClient({ url: process.env.REDIS_URL });
redisClient.on("error", (err) => console.error("Redis client error:", err.message));

let connecting = null;
export function getRedis() {
  if (!connecting) connecting = redisClient.connect();
  return connecting.then(() => redisClient);
}