import app from "./worker.js";

export default {
  async fetch(request, env, ctx) {
    try {
      return await app.fetch(request, env, ctx);
    } catch (e) {
      return new Response("DEBUG: " + (e && e.stack || e));
    }
  },
  scheduled: app.scheduled
};
