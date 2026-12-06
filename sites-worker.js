export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const keys = [...url.searchParams.keys()];
    if (keys.some((key) => key.toLowerCase().startsWith("utm_"))) {
      for (const key of keys) {
        if (key.toLowerCase().startsWith("utm_")) url.searchParams.delete(key);
      }
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
