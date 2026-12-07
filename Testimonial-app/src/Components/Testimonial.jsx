
import { useState } from "react";
import "./Testimonial.css";

const reviews = [
  {
    id: 1,
    name: "Amit Singh",
    role: "Project Mentor",
    image: "/images/amit.jpg",
    message:
      "A dedicated developer who learns quickly and builds great projects. His problem-solving skills are impressive."
  },
  {
    id: 2,
    name: "Rahul Sharma",
    role: "Frontend Developer",
    image: "/images/rahul.jpg",
    message:
      "Great teamwork and excellent problem-solving skills. It was a wonderful experience working together."
  },
  {
    id: 3,
    name: "Priya Kumar",
    role: "UI Designer",
    image: "/images/priya.jpg",
    message:
      "A creative person with a good understanding of frontend development and user interface design."
  }
];

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % reviews.length
    );
  };

  const previousReview = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + reviews.length) % reviews.length
    );
  };

  const currentReview = reviews[currentIndex];

  return (
    <section className="testimonial-section">

      <h1>What People Say</h1>
      <p className="subtitle">Testimonials</p>

      <div className="review-card">

        <img
          src={currentReview.image}
          alt={currentReview.name}
          className="review-image"
        />

        <h2>{currentReview.name}</h2>

        <h4>{currentReview.role}</h4>

        <p className="review-message">
          "{currentReview.message}"
        </p>

        <div className="slider-buttons">

          <button onClick={previousReview}>
            Previous
          </button>

          <button onClick={nextReview}>
            Next
          </button>

        </div>

        <p className="review-count">
          {currentIndex + 1} / {reviews.length}
        </p>

      </div>
    </section>
  );
};

export default Testimonial;
