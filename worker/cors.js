// worker/cors.js — shared CORS headers for every route this Worker serves.

/** ALLOWED_ORIGINS is a comma-separated list of exact origins. */
export const isAllowedOrigin = (env, origin) =>
  !!origin && env.ALLOWED_ORIGINS.split(",").some((o) => o.trim() === origin);

/** `origin` is the caller's origin if allowed, otherwise null: then no origin is granted. */
export function corsHeaders(origin) {
  return {
    ...(origin && { "Access-Control-Allow-Origin": origin }),
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    Vary: "Origin",
  };
}
