const express = require("express");
const { addReviews, getReviews } = require("../controllers/reviewsController");
const router = express.Router();

router.post("/add", addReviews);
router.get("/get/:company", getReviews);

module.exports = router;
