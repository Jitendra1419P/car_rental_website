import React from "react";

const Header = ({ hedar, title, span, img_url }) => {
  return (
    <>
      <div className="banner-section flex justify-center items-center h-[350px] lg:h-[550px]">
        <div className="banner-section-content text-center z-10">
          <h6 className="uppercase text-sm lg:text-xl text-white font-bricolage">
            - {hedar}
          </h6>
          <h1 className="text-4xl lg:text-5xl xl:text-8xl font-semibold font-bricolage text-red-600">
            <span className="text-white font-bricolage">{span}</span> {title}
          </h1>
        </div>
      </div>
    </>
  );
};

export default Header;
