// Prevent the Angular fallback from serving the homepage for withdrawn URLs.
module.exports = function retired(_req, res) {
  res.writeHead(410, {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Robots-Tag': 'noindex',
  });
  res.end('Page removed.');
};
