import { SwiperSlide } from "swiper/react";
import "swiper/css";
import { Car_Categories } from "../assets/assets";
import Car_Cad from "./Car_Cad";
import Title from "./Title";

const CarCategories = () => {
  return (
    <>
      <div className="car-categories lg:px-[12%] px-[8%] py-[50px] lg:y-[90px]">
        <Title
          hedar="Car Categories"
          title="Choose the Right Car For Your Trip"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {Car_Categories.map((carcateg, index) => (
            <SwiperSlide key={index}>
              <Car_Cad
                title={carcateg.title}
                desc={carcateg.desc}
                image={carcateg.image}
              />
            </SwiperSlide>
          ))}
        </div>
      </div>
    </>
  );
};

export default CarCategories;
