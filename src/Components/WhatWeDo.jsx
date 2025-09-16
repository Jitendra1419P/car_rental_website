import { Other_Services } from "../assets/assets";
import Title from "./Title";

const WhatWeDo = () => {
  return (
    <>
      <div className="our-servive lg:px-[12%] px-[8%] py-[50px] lg:py-[90px]">
        <Title hedar="What We Do" title="Other Services" />

        <div className="our-service-wrapper">
          <div className="grid w-full gap-12 grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3">
            {Other_Services.map((service) => (
              <div
                key={service.id}
                className="service-item relative text-white rounded-[30px] bg-[#222222] w-full"
              >
                <h5 className="font-semibold text-3xl mb-3 font-bricolage">
                  {service.title}
                </h5>
                <p className="text-[#999] text-lg">{service.desc}</p>
                <div className="curv">
                  <div className="service-item-curv section-item-curv">
                    {service.id}.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default WhatWeDo;
