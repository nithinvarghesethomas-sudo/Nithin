import { useState, useEffect } from "react";
import "./Gallery.css";

import img1 from "../../assets/gallery/gallery1.png";
import img2 from "../../assets/gallery/gallery2.png";
import img3 from "../../assets/gallery/gallery3.png";
import img4 from "../../assets/gallery/gallery4.png";

function Gallery() {
  const images = [img1, img2, img3, img4];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="gallery">
      <h2>Our Work Gallery</h2>

      <div className="gallery-slider-container">
        <div className="gallery-slider">
          <img
            src={images[currentIndex]}
            alt={`gallery-${currentIndex}`}
            className="slider-image"
          />
        </div>

        {/* Navigation Buttons */}
        <button className="slider-button prev-button" onClick={goToPrevious}>
          &#10094;
        </button>
        <button className="slider-button next-button" onClick={goToNext}>
          &#10095;
        </button>

        {/* Dots Indicators */}
        <div className="slider-dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>

      {/* Grid View for Desktop */}
      <div className="gallery-grid">
        {images.map((img, index) => (
          <img key={index} src={img} alt="gallery" />
        ))}
      </div>
    </section>
  );
}

export default Gallery;