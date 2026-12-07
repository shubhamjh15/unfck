// www.unfck.site -> https://unfck.site (301, path and query kept).
// One canonical host, so Google stops finding a duplicate of every page.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = "unfck.site";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  },
};
