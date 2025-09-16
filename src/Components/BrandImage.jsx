import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { brands } from "../assets/assets";
import "swiper/css";

const BrandImage = () => {
  return (
    <>
      <div className="bg-[#222222] w-full lg:px-[12%] px-[8%] py-[50px]">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={6}
          spaceBetween={20}
          loop={true}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          className="brands-swiper flex justify-center items-center"
          breakpoints={{
            1399: { slidesPerView: 6 },
            767: { slidesPerView: 4 },
            575: { slidesPerView: 2 },
            0: { slidesPerView: 1 },
          }}
        >
          {brands.map((brand, index) => (
            <SwiperSlide key={index}>
              <div className="brand-image h-[120px] w-full md:w-[120px] flex justify-center items-center">
                <img
                  src={brand}
                  alt={`brand-${index + 1}`}
                  className="w-full h-full object-contain md:object-center"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default BrandImage;
