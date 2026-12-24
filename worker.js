export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname.toLowerCase() === "www.cantonbutler.com") {
      url.protocol = "https:";
      url.hostname = "cantonbutler.com";
      return new Response(null, {
        status: 301,
        headers: {
          Location: url.toString(),
          "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
