import "react-datepicker/dist/react-datepicker.css";
import "swiper/css";

import Abouts from "../Components/About";

import { assets } from "../assets/assets";
import Header from "../Components/Header";
import Banner from "../Components/Banner";
import CarCategories from "../Components/CarCategories";
import WhatWeDo from "../Components/WhatWeDo";
import Testimonials from "../Components/Testimonials";
import Teams from "../Components/Teams";

const About = () => {
  return (
    <>
      <Header hedar="RideLux" span="About" title="Us" />
      <Abouts />
      <Banner />
      <CarCategories />
      <WhatWeDo />
      <Teams />
    </>
  );
};

export default About;
