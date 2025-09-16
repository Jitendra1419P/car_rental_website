import Title from "./Title";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { assets, teamMembers } from "../assets/assets";
import "swiper/css";

const Teams = () => {
  return (
    <div className="lg:px-[12%] px-[8%] py-[50px] lg:py-[90px]">
      <Title hedar="Certified Team" title="Other Experts" span="Team" />

      <Swiper
        modules={[Autoplay, Pagination]}
        loop={true}
        slidesPerView={3}
        spaceBetween={40}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        breakpoints={{
          1400: { slidesPerView: 3 },
          1199: { slidesPerView: 2 },
          767: { slidesPerView: 1.5 },
          0: { slidesPerView: 1 },
        }}
        className="mt-[70px]"
      >
        {teamMembers.map((member) => (
          <SwiperSlide key={member.id}>
            <div className="our-team relative rounded-2xl overflow-hidden group shadow-md cursor-pointer">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-72 object-cover z-[5]"
              />
              <div className="relative z-[5]">
                <div className="curv">
                  <div className="section-item-curv our-team-curv">
                    <i className="fa-solid fa-info"></i>
                  </div>
                </div>
                <div className="team-info">
                  <h4 className="text-xl lg:text-2xl mb-1 font-semibold font-bricolage">
                    {member.name}
                  </h4>
                  <h6 className="text-[#f2f2f2] xl:text-lg text-sm">
                    {member.role}
                  </h6>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Teams;
