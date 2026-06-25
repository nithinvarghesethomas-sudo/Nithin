import "./Reviews.css";

function Reviews() {
  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>

      <div className="review-grid">

        <div className="review-card">
          ⭐⭐⭐⭐⭐
          <p>
            Excellent mobile repair service.
          </p>
          <h4>- Arun</h4>
        </div>

        <div className="review-card">
          ⭐⭐⭐⭐⭐
          <p>
            Fast and affordable laptop repair.
          </p>
          <h4>- Nithin</h4>
        </div>

        <div className="review-card">
          ⭐⭐⭐⭐⭐
          <p>
            Professional WiFi installation.
          </p>
          <h4>- John</h4>
        </div>

      </div>
    </section>
  );
}

export default Reviews;