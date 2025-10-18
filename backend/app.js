const express = require("express");
const db = require("./utils/dbConnection");
const review = require("./models/reviewModel");
const reviewRoutes = require("./routes/reviewRoutes");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use("/reviews", reviewRoutes);

db.sync({ force: true })
  .then((res) => {
    app.listen(3000, (err) => {
      console.log("server running on port  http://localhost:3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });
