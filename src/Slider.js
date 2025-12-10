import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import {
  FaComments,
  FaHeadset,
  FaUser,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "./slider.css";

const Item = ({ icon, index }) => {
  return (
    <div className="item">
      <div className="item-content">
        <div className="icon">{icon}</div>
        <span className="item-number">{index + 1}</span>
        <span className="item-link">READ MORE</span>
      </div>
    </div>
  );
};

export default function Slider() {
  const items = [
    <FaUser />,
    <FaComments />,
    <FaHeadset />,
    <FaUser />,
    <FaComments />,
    <FaHeadset />,
    <FaUser />,
    <FaComments />,
    <FaHeadset />,
    <FaUser />,
    <FaComments />,
    <FaHeadset />,
    <FaUser />,
    <FaComments />,
    <FaHeadset />,
    <FaUser />,
    <FaComments />,
    <FaHeadset />,
    <FaUser />,
    <FaComments />,
  ];

  const slidesPerView = 3;
  const shouldLoop = items.length >= slidesPerView;

  return (
    <div className="slider-wrapper">
      <div className="slider-container">
        <Swiper
          modules={[Navigation, EffectCoverflow]}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          loop={shouldLoop}
          loopAdditionalSlides={2}
          loopedSlides={items.length}
          coverflowEffect={{
            rotate: 25,
            stretch: 0,
            depth: 150,
            modifier: 1,
            slideShadows: false,
          }}
          className="swiper-effect"
        >
          {items.map((icon, index) => (
            <SwiperSlide key={index} className="swiper-slide-custom">
              <Item icon={icon} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="nav-controls">
        <button className="nav-btn custom-prev">
          <FaChevronLeft />
        </button>
        <button className="nav-btn custom-next">
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}