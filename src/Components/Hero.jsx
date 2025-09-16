import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { slides } from "../assets/assets";

const Hero = () => {
  return (
    <div className="hero w-[100%] h-screen overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        autoplay={{ delay: 2500 }}
        speed={1500}
        pagination={{ clickable: true }}
        className="hero-swiper w-full h-full"
      >
        {slides.map(({ id, title, subtitle, description, bgClass }) => (
          <SwiperSlide key={id}>
            <div
              className={`hero-slide w-full h-full flex items-center px-[12%]`}
              style={{ backgroundImage: `url(${bgClass})` }}
            >
              <div className="hero-content text-white lg:w-[60%]">
                <span className="font-bricolage text-xs sm:text-sm lg:text-md uppercase tracking-widest bg-[#e8021f] px-2 py-1 rounded-sm">
                  - Premium
                </span>
                <h1 className="font-bricolage text-3xl sm:text-5xl md:text-6xl xl:text-7xl xxl:text-8xl font-medium hero-title my-3">
                  {title}
                </h1>
                <p className="my-2 text-lg lg:text-2xl font-bricolage hero-subtitle text-gray-300">
                  {subtitle}
                </p>
                <p className="my-5 xl:my-7 lg:w-[60%] hero-pere text-gray-300">
                  {description}
                </p>
                <div className="hero-btns flex flex-wrap gap-4 mt-5 lg:mt-8">
                  <button className="default-btn bg-[#e8021f] transition-all hover:bg-white hover:text-black py-3 px-5 lg:px-7 lg:py-5 font-bricolage rounded-full transform hover:-translate-y-1">
                    View More &nbsp;
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                  <button className="default-btn border py-3 px-5 lg:px-7 lg:py-5 font-bricolage rounded-full transition-all hover:bg-[#e8021f] hover:border-transparent transform hover:-translate-y-1">
                    Rent Now &nbsp;
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hero;
