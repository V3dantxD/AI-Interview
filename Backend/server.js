const app = require("./src/app");
const connectDB = require("./src/db/db");

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
connectDB();

// const {
//   resume,
//   selfDescription,
//   jobDescription,
// } = require("./src/services/temp");
// const { generateInterviewReport } = require("./src/services/ai.service");

// generateInterviewReport({
//   resume,
//   selfDescription,
//   jobDescription,
// });
