import { features } from "../assets/assets";

const FeatureList = () => {
  return (
    <>
      <div className="space-y-4 mb-10">
        {features.map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#222] flex items-center justify-center text-[#e8021f]">
              <i className="ri-check-double-line"></i>
            </div>
            <span className="text-white">{item}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default FeatureList;
