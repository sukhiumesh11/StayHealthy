import React, { useState } from "react";

function GiveReviews({ doctorId, doctorName = "Doctor", onReviewSubmit }) {
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");

  const handleOpenForm = () => {
    if (isSubmitted) return;
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !review.trim()) {
      setError("Please enter both your name and review.");
      return;
    }

    setError("");
    const payload = {
      doctorId,
      doctorName,
      name: name.trim(),
      review: review.trim(),
      rating: Number(rating),
    };

    if (onReviewSubmit) {
      onReviewSubmit(payload);
    }

    setIsSubmitted(true);
    setShowForm(false);
  };

  return (
    <div className="give-reviews">
      {!isSubmitted ? (
        <button
          type="button"
          className="give-review-btn"
          onClick={handleOpenForm}
          disabled={showForm}
        >
          Give Review
        </button>
      ) : (
        <button type="button" className="give-review-btn" disabled>
          Review Submitted
        </button>
      )}

      {showForm && !isSubmitted && (
        <form onSubmit={handleSubmit} className="review-form">
          <h4>Review {doctorName}</h4>
          {error && <p className="error">{error}</p>}

          <label htmlFor={`review-name-${doctorName}`}>Name</label>
          <input
            id={`review-name-${doctorName}`}
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor={`review-rating-${doctorName}`}>Rating (1-5)</label>
          <select
            id={`review-rating-${doctorName}`}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
          </select>

          <label htmlFor={`review-text-${doctorName}`}>Review</label>
          <textarea
            id={`review-text-${doctorName}`}
            placeholder="Write your review..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            required
          />

          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
}

export default GiveReviews;
