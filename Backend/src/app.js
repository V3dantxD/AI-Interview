const express = require("express");
const interviewRouter = require("./routes/interview.routes");
const authroutes = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(
  cors({
    origin: "https://ai-interview.vercel.app",
  }),
);
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authroutes);
app.use("/api/interview", interviewRouter);

module.exports = app;
