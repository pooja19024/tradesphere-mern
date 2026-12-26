const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    createProxyMiddleware("/api/auth", {
      target: "http://localhost:4000",
      changeOrigin: false,

      onProxyReq: (proxyReq, req) => {
        if (req.headers.origin) {
          proxyReq.setHeader("Origin", req.headers.origin);
        }
      },
    })
  );
};