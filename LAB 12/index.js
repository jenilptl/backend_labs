const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const LibRouter = require("./routes/Librarian.route");
const StuRouter = require("./routes/Student.route");
const BookRouter = require("./routes/Book.route");

dotenv.config();

const app = express();

app.use(express.json());

mongoose.connect(process.env.mongourl)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("DB connection error:", err.message);
  });

app.use("/librarian", LibRouter);
app.use("/book", BookRouter);
app.use("/student", StuRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
