import { Other_Services } from "../assets/assets";
import Car_Service from "../Components/Car_Service";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Banner from "../Components/Banner";
import CarCategories from "../Components/CarCategories";
import BrandImage from "../Components/BrandImage";
import WhatWeDo from "../Components/WhatWeDo";
import Title from "../Components/Title";
import Testimonials from "../Components/Testimonials";
import Blog from "../Components/blog";

const Index = () => {
  return (
    <>
      <Hero />

      <About />

      <Banner />

      <CarCategories />

      <BrandImage />

      <WhatWeDo />

      <div className="car lg:px-[12%] px-[8%] py-[50px] lg:py-[90px]">
        <Title hedar="Cars" title="Choose the Right Car Find Your Trip" />
        <Car_Service />
      </div>

      <Testimonials />

      <Blog />
    </>
  );
};

export default Index;
