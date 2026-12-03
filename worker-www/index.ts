/** www.futurelabs.ng/* → https://futurelabs.ng/* (one URL per page for search engines). */
export default {
  fetch(request: Request): Response {
    const url = new URL(request.url);
    url.hostname = 'futurelabs.ng';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  },
};
