const Reviews = require("../models/reviewModel");
const addReviews = async (req, res) => {
  console.log("addReviews called", { body: req.body }); // देखें कि body आ रहा है या नहीं
  try {
    const { companyName, pros, cons, rating } = req.body;

    if (!companyName || !rating || !pros || !cons) {
      return res.status(400).json("All fields are required!");
    }
    const review = await Reviews.create({
      companyName: companyName,
      pros: pros,
      cons: cons,
      rating: rating,
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: "server error" });
  }
};

const getReviews = async (req, res) => {
  try {
    const { company } = req.params;

    const allReviews = await Reviews.findAll({
      where: {
        companyName: company,
      },
      order: [["id", "ASC"]],
    });

    if (!allReviews || allReviews.length === 0) {
      return res.status(404).json({ error: "No reviews found!" });
    }

    const total = allReviews.reduce((sum, review) => {
      return sum + review.rating;
    }, 0);

    const avg = (total / allReviews.length).toFixed(1);

    res.status(200).json({
      company: company,
      avg,
      reviews: allReviews.map((review) => {
        return { pros: review.pros, cons: review.cons, rating: review.rating };
      }),
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: "server error" });
  }
};

module.exports = {
  addReviews,
  getReviews,
};
