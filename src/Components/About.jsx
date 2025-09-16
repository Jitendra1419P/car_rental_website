import about from "../assets/about.jpg";
import FeatureList from "./FeatureList";

const About = () => {
  return (
    <>
      <div className="about text-white lg:px-[10%] px-[8%] py-[50px] lg:py-[90px]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative w-auto sm:h-[450px] lg:h-[600px]">
            <img
              src={about}
              alt=""
              className="rounded-3xl w-full h-full object-contain md:object-cover"
            />
            <div className="curv bg-[#111111]">
              <div className="about-item-curv section-item-curv">
                <i className="ri-play-line text-xl"></i>
              </div>
            </div>
          </div>
          <div>
            <p className="uppercase text-xs md:text-sm tracking-widest text-[#e8021f] mb-2">
              - Rentax
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mb-3 font-bricolage">
              We Are More Than <br />
              <span className="text-[#e8021f] font-bricolage">
                A Car Rental Company
              </span>
            </h2>
            <p className="text-gray-400 leading-relaxed my-6 text-sm lg:text-base">
              Car repair quisque sodales dui ut varius vestibulum drana tortor
              turpis portition tellus eu euismod nisl massa nutodio in the miss
              volume place urna lacinia in the miss on volume interdum.
            </p>
            <div className="space-y-4 mb-10">
              <FeatureList />
            </div>
            <button className="bg-[#e8021f] text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-black transition-colors duration-300">
              Read More <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
