const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(
  "/registration",
  createProxyMiddleware({
    target: "http://localhost:5001",
    changeOrigin: true,
    pathRewrite: {
      "^/registration": "",
    },
  })
);

app.use(
  "/auth",
  createProxyMiddleware({
    target: "http://localhost:5002",
    changeOrigin: true,
    pathRewrite: {
      "^/auth": "",
    },
  })
);

app.use(
  "/student",
  createProxyMiddleware({
    target: "http://localhost:5003",
    changeOrigin: true,
    pathRewrite: {
      "^/student": "",
    },
  })
);

app.use(
  "/teacher",
  createProxyMiddleware({
    target: "http://localhost:5004",
    changeOrigin: true,
    pathRewrite: {
      "^/teacher": "",
    },
  })
);

app.get("/", (req, res) => {
  res.json({
    message: "API Gateway is running",
    routes: {
      registration: "/registration/register",
      login: "/auth/login",
      student: "/student/viewassignment",
      teacher: "/teacher/addassignment",
    },
  });
});

app.listen(process.env.PORT, () => {
  console.log(`API Gateway running on port ${process.env.PORT}`);
});