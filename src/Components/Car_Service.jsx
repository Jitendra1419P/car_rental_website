import { Link } from "react-router-dom";
import Cardata from "../Cars.json";

const Car_Service = () => {
  const currency = import.meta.env.VITE_CURRENCY;
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {Cardata.map((car) => (
          <div
            key={car.id}
            className="car-item group bg-[#1e1f22] relative w-full"
          >
            <div className="car-image w-full relative h-[250px] overflow-hidden">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover md:object-center group-hover:scale-110 transition-all duration-300"
              />
              <div className="car-info absolute bottom-0 p-5 left-0 z-10">
                <h4 className="text-2xl md:text-3xl font-bricolage text-white font-semibold">
                  {car.name}
                </h4>
                <span className="text-red-100 font-bricolage text-xl">
                  {car.type}
                </span>
              </div>
            </div>

            <div className="car-content p-5 py-10 relative">
              <ul className="flex gap-3 justify-between items-center flex-wrap">
                <li className="text-gray-300 text-lg md:text-xl">
                  <i className="fa-regular fa-user text-[#e8021f] pe-2"></i>
                  {car.seats}
                </li>
                <li className="text-gray-300 text-lg md:text-xl">
                  <i className="fa-regular fa-user text-[#e8021f] pe-2"></i>
                  {car.transmission}
                </li>
                <li className="text-gray-300 text-lg md:text-xl">
                  <i className="fa-regular fa-user text-[#e8021f] pe-2"></i>
                  {car.speed}
                </li>
              </ul>
              <div className="flex justify-between items-center mt-12">
                <h4 className="text-2xl md:text-4xl font-bold font-bricolage text-white">
                  {`${currency} ${car.price}`} / Day
                </h4>
                <Link to={`/car/${car.id}`}>
                  <button className="text-white bg-red-600 px-5 py-3 text-lg md:text-xl rounded-full cursor-pointer">
                    Book Now
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Car_Service;
