const express = require("express");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

const verifyStudentToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Access denied. No token provided.",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "student") {
      return res.status(403).json({
        message: "Access denied. Student role required.",
      });
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

app.get("/viewassignment", verifyStudentToken, (req, res) => {
  res.json({
    message: "Student can view assignments",
    assignments: [
      {
        id: 1,
        title: "Microservice Assignment",
        subject: "Cloud Native Development",
      },
      {
        id: 2,
        title: "API Testing",
        subject: "Software Testing",
      },
    ],
    user: req.user,
  });
});

app.put("/studentupdateprofile", verifyStudentToken, (req, res) => {
  const { name, phone } = req.body;

  res.json({
    message: "Student profile updated successfully",
    updatedProfile: {
      name,
      phone,
    },
    user: req.user,
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Student Service running on port ${process.env.PORT}`);
});