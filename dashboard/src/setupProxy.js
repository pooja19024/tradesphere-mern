const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {

  // Authentication API
  app.use(
    createProxyMiddleware("/api/auth", {
      target: "http://localhost:4000",
      changeOrigin: true,
    })
  );

  // Trading APIs
  app.use(
    createProxyMiddleware(
      [
        "/allHoldings",
        "/allPositions",
        "/allOrders",
        "/newOrder",
      ],
      {
        target: "http://localhost:3002",
        changeOrigin: true,
      }
    )
  );

};