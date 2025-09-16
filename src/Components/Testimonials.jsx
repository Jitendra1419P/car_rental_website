import { Swiper, SwiperSlide } from "swiper/react";
import Title from "./Title";
import { Autoplay, Pagination } from "swiper/modules";
import { testimonials } from "../assets/assets";

const Testimonials = () => {
  return (
    <>
      <div className="testimonials lg:px-[12%] px-[8%] py-[50px] lg:py-[90px]">
        <Title
          hedar="Testimonials"
          title="Trusted by Thousands"
          span="of RideLux."
        />

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          pagination={{ clickable: true }}
          loop={true}
          autoplay={{
            delay: 3000,
          }}
          breakpoints={{
            1399: { slidesPerView: 3 },
            991: { slidesPerView: 2 },
            0: { slidesPerView: 1 },
          }}
        >
          {testimonials.map((test, index) => (
            <SwiperSlide key={index}>
              <div className="rounded-[30px] bg-[#222] text-left p-8 shadow-md flex flex-col justify-between">
                <div className="flex items-start justify-between mb-6">
                  <span className="text-4xl text-white mr-4 fa-solid fa-quote-lef"></span>
                  <div className="flex space-x-1">
                    {Array(5)
                      .fill()
                      .map((_, i) => (
                        <span
                          key={i}
                          className="text-yellow-600 text-xl fa-solid fa-star"
                        ></span>
                      ))}
                  </div>
                </div>
                <div className="text-white text-lg mb-6 font-bricolage">
                  {test.text}
                </div>
                <div className="flex items-center mt-6">
                  <div className="curv">
                    <div className="service-item-curv section-item-curv bg-transparent test-cruve">
                      <img src={test.img} alt="user" className="rounded-full" />
                    </div>
                  </div>
                  <div className="ps-[100px]">
                    <p className="font-bricolage text-xl text-[#e8021f]">
                      {test.name}
                    </p>
                    <p className="text-[#999] text-sm font-bricolage">
                      {test.role}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default Testimonials;
