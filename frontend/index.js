const reviewList = document.getElementById("reviewList");
const searchBtn = document.getElementById("btnSearch");
const form = document.getElementById("reviewForm");
const searchInput = document.getElementById("search");
const stars = document.querySelectorAll(".star");
let starRating = 0;

stars.forEach((star, i) => {
  star.addEventListener("click", () => {
    starRating = i + 1;

    stars.forEach((s) => s.classList.remove("active"));

    stars.forEach((star, j) => {
      if (j < starRating) {
        star.classList.add("active");
      }
    });
  });
});

function throttle(fn, delay) {
  let flag = true;
  return function (...args) {
    if (flag) {
      fn(...args);
      flag = false;
      setTimeout(() => (flag = true), delay);
    }
  };
}

const throttleCompanyReviews = throttle(companyReviews, 1000);

async function handleSubmit(event) {
  event.preventDefault();
  const company = document.getElementById("company").value;
  const pros = document.getElementById("pros").value;
  const cons = document.getElementById("cons").value;

  if (starRating === 0) {
    alert("please give star rating");
    return;
  }

  const reviewObj = {
    companyName: company,
    pros: pros,
    cons: cons,
    rating: starRating,
  };

  try {
    await axios.post("http://localhost:3000/reviews/add", reviewObj);
    form.reset();
    starRating = 0;
    stars.forEach((star) => star.classList.remove("active"));
  } catch (err) {
    console.log(err.message);
    alert("something is wrong!");
  }
}

searchBtn.addEventListener("click", () => {
  const inputValue = (searchInput.value || "").trim();
  searchInput.value = "";
  if (!inputValue) {
    alert("Enter company name");
    return;
  }
  reviewList.innerHTML = "";
  throttleCompanyReviews(inputValue);
});

async function companyReviews(companyName) {
  try {
    const res = await axios.get(
      `http://localhost:3000/reviews/get/${encodeURIComponent(companyName)}`
    );

    const data = res.data;
    reviewList.innerHTML = "";
    const top = document.createElement("div");
    top.className = "p-3 mt-2 mb-2 bg-white rounded";
    top.innerHTML = `
        
        <div class="fs-5"><strong class="text-success ">Company Name:</strong> ${data.company}</div>
      <div class="fs-5"><strong class="text-success ">Average Rating:</strong> ${data.avg}</div>

        `;
    reviewList.appendChild(top);

    if (data.reviews.length !== 0) {
      const companyReviews = data.reviews;

      companyReviews.forEach((reviewObject) => {
        const reviewsdiv = document.createElement("div");

        reviewsdiv.className = "mb-2 p-3 bg-light rounded";

        reviewsdiv.innerHTML = `
          <p><strong  class="text-success">Pros:</strong> ${
            reviewObject.pros
          }</p>
          <p><strong  class="text-success">Cons:</strong> ${
            reviewObject.cons
          }</p>
        <p><strong  class="text-success">Rating:</strong> ${printRatingStars(
          reviewObject.rating
        )}</p>
         <br>
        `;
        reviewList.appendChild(reviewsdiv);
      });
    } else {
      const msg = document.createElement("p");
      msg.className = "p-3 bg-light text-warning";
      msg.textContent = "No reviews ";
      reviewList.appendChild(msg);
    }
  } catch (err) {
    console.log(err.message);
    alert("please give some rating. Thankyou!");
  }
}

function printRatingStars(rating) {
  return (
    `<span class="star-black">${"★".repeat(rating)}</span>` +
    `<span class="star-left">${"★".repeat(5 - rating)}</span>`
  );
}
