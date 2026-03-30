const authMiddleware = require("../middlewares/auth.middleware");
const express = require("express");
const interviewController = require("../controllers/interview.controller");
const uploadMiddleware = require("../middlewares/file.middleware");

const interviewRouter = express.Router();

interviewRouter.post(
  "/",
  authMiddleware.authUser,
  uploadMiddleware.single("resume"),
  interviewController.generateInterviewReportController,
);

interviewRouter.get(
  "/report/:interviewId",
  authMiddleware.authUser,
  interviewController.getInterviewReportById,
);

interviewRouter.get(
  "/",
  authMiddleware.authUser,
  interviewController.getAllInterviewReport,
);
interviewRouter.post(
  "/resume/pdf/:interviewReportId",
  authMiddleware.authUser,
  interviewController.generateResumePdfController,
);
module.exports = interviewRouter;
