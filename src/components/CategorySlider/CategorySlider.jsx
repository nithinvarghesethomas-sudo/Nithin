import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { categories } from "../../data/categories";
import "./CategorySlider.css";
import { useNavigate } from "react-router-dom";

function CategorySlider() {
  const navigate = useNavigate();

  return (
    <div className="sliderWrapper">
      <Swiper spaceBetween={20} slidesPerView={3}>
        {categories.map((cat) => (
          <SwiperSlide key={cat.id}>
            <div className="card" onClick={() => navigate(cat.path)}>
              <h3>{cat.title}</h3>
              <button>Explore</button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default CategorySlider;