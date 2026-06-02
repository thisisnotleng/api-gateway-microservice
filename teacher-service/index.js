const express = require("express");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

const verifyTeacherToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Access denied. No token provided.",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "teacher") {
      return res.status(403).json({
        message: "Access denied. Teacher role required.",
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

app.post("/addassignment", verifyTeacherToken, (req, res) => {
  const { title, subject } = req.body;

  res.json({
    message: "Assignment added successfully",
    assignment: {
      title,
      subject,
    },
    user: req.user,
  });
});

app.get("/searchstudent", verifyTeacherToken, (req, res) => {
  res.json({
    message: "Teacher can search student",
    students: [
      {
        id: 1,
        name: "Student One",
        email: "student@example.com",
      },
    ],
    user: req.user,
  });
});

app.delete("/removeassignment/:id", verifyTeacherToken, (req, res) => {
  res.json({
    message: "Assignment removed successfully",
    removedAssignmentId: req.params.id,
    user: req.user,
  });
});

app.listen(process.env.PORT, () => {
  console.log(`Teacher Service running on port ${process.env.PORT}`);
});