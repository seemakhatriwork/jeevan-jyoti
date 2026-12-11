const backendOrigin = 'http://127.0.0.1:8787';

module.exports = {
  '/api/enquiries': {
    target: backendOrigin,
    changeOrigin: true,
    onProxyReq(proxyRequest, request) {
      const host = request.headers.host;
      // Translate only same-origin loopback requests. Preserve other origins for backend validation.
      if (/^(localhost|127\.0\.0\.1):\d+$/.test(host) && request.headers.origin === `http://${host}`) {
        proxyRequest.setHeader('Origin', backendOrigin);
      }
    },
  },
};
