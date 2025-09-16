import React from "react";

const Car_Cad = ({ title, desc, image }) => {
  return (
    <>
      <div className="bg-[#1e1e23] h-auto md:h-[400px] car-crg-item relative flex justify-between items-start flex-col overflow-hidden w-full">
        <div className="car-ctg-info p-4">
          <h4 className="text-white text-3xl xxl:text-4xl font-semibold font-bricolage pb-1">
            {title}
          </h4>
          <span className="text-gray-400 text-lg xxl:text-xl font-bricolage">
            {desc}
          </span>
        </div>
        <div className="car-ctg w-full h-full">
          <img
            src={image}
            alt="car-ctg-image"
            className="w-[100%] h-full object-center translate-x-10 translate-y-10"
          />
        </div>
      </div>
    </>
  );
};

export default Car_Cad;
