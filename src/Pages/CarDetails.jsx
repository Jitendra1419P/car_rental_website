import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import cardata from "../Cars.json";
import { useParams } from "react-router-dom";
import { useRef, useState } from "react";
import { rentalConditions } from "../assets/assets";

const CarDetails = () => {
  const currency = import.meta.env.VITE_CURRENCY;

  const { id } = useParams();
  const car = cardata.find((c) => c.id === id);
  const [openIndex, setOpenIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!car)
    return <div className="text-white text-center mt-20">Car not Found</div>;

  const [pickUpDate, setPickUpDate] = useState(null);
  const [dropOffDate, setDropOffDate] = useState(null);

  const datePickerRef = useRef(null);

  const openCalender = () => {
    if (datePickerRef.current) {
      datePickerRef.current.setFocus();
    }
  };

  const returnPickerRef = useRef(null);

  const openreturnCalender = () => {
    if (returnPickerRef.current) {
      returnPickerRef.current.setFocus();
    }
  };

  return (
    <>
      <div className="bg-[#121212] text-white font-sans">
        <div
          className="relative h-[70vh] bg-cover bg-center flex items-end px-[12%] py-20"
          style={{ backgroundImage: `url(${car.image})` }}
        >
          <div className="absolute inset-0 cars-det-section"></div>
          <div className="relative z-10">
            <h6 className="uppercase text-xl tracking-widest text-red-500 font-bricolage">
              Luxury Cars
            </h6>
            <h1 className="text-4xl lg:text-6xl font-bold font-bricolage">
              {car.name}
            </h1>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 px-[12%] py-14">
        <div className="flex-1 space-y-12">
          <section className="text-white">
            <h2 className="text-2xl text-white font-bold mb-4 font-bricolage">
              General Information
            </h2>
            <p className="text-gray-400 text-sm mb-4">
              Enjoy a premium car rental experience with top-notch services and
              flexible conditions.
            </p>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center hover:text-white transition">
                <i className="ri-check-line text-red-600 mr-2"></i>
                24/7 Roadside Assistance
              </li>
              <li className="flex items-center hover:text-white transition">
                <i className="ri-check-line text-red-600 mr-2"></i>
                Free Cancellation & Return
              </li>
              <li className="flex items-center hover:text-white transition">
                <i className="ri-check-line text-red-600 mr-2"></i>
                Pay at Arrival
              </li>
            </ul>
          </section>

          <section className="text-white">
            <h2 className="text-2xl text-white font-bold mb-4 font-bricolage">
              Rental Conditions
            </h2>
            <div className="space-y-4">
              {rentalConditions.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#1a1a1a] rounded-xl overflow-hidden"
                >
                  <div
                    onClick={() => toggleAccordion(index)}
                    className="cursor-pointer px-6 py-4 flex justify-between items-center hover:bg-[#2a2a2a] transition duration-300"
                  >
                    <span className="font-medium text-sm">
                      {`${index + 1}. ${item.title}`}
                    </span>
                    <i
                      className={`ri-arrow-${
                        openIndex === index ? "up" : "down"
                      }-s-line text-red-600`}
                    ></i>
                  </div>
                  <div
                    className={`px-6 text-sm text-gray-400 overflow-hidden transition-all duration-500 ease-in-out ${
                      openIndex === index
                        ? "max-h-[300px] pt-5 pb-4"
                        : "max-h-0 pt-0"
                    }`}
                  >
                    {openIndex === index && <div>{item.description}</div>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="w-full lg:w-[320px] space-y-6 bg-[#1a1a1a] rounded-2xl p-6 shadow-md h-full">
          <div className="text-center">
            <p className="text-5xl font-bold text-white font-bricolage">
              {`${currency} ${car.price}`}{" "}
              <span className="text-sm font-medium font-bricolage text-white">
                / Rent Pre Day
              </span>
            </p>
          </div>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex justify-between">
              <span>
                <span>
                  <i className="ri-door-line text-red-600 mr-2"></i>
                  Doors
                </span>
                <span>{car.door}</span>
              </span>
            </li>

            <li className="flex justify-between">
              <span>
                <span>
                  <i className="ri-user-line text-red-600 mr-2"></i>
                  Passengers
                </span>
                <span>{car.passengers}</span>
              </span>
            </li>

            <li className="flex justify-between">
              <span>
                <span>
                  <i className="ri-settings-2-line text-red-600 mr-2"></i>
                  Transmission
                </span>
                <span> {car.transmission}</span>
              </span>
            </li>

            <li className="flex justify-between">
              <span>
                <span>
                  <i className="ri-suitcase-line text-red-600 mr-2"></i>
                  Luggage
                </span>
                <span>{car.Bages}</span>
              </span>
            </li>

            <li className="flex justify-between">
              <span>
                <span>
                  <i className="ri-snowflake-line text-red-600 mr-2"></i>
                  Air Condition
                </span>
                <span>Yes</span>
              </span>
            </li>

            <li className="flex justify-between">
              <span>
                <span>
                  <i className="ri-user-star-line text-red-600 mr-2"></i>
                  Age
                </span>
                <span>25</span>
              </span>
            </li>
          </ul>
          <div className="flex gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="flex-1 bg-red-600 text-white text-[20px] rounded-xl py-2 hover:bg-red-600 transition font-bricolage cursor-pointer"
            >
              Rent Now
            </button>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-[#0d0d0d]/90 border border-red-600/30 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden">
            <div className="bg-red-600 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white font-bricolage">
                Book Your Dream Car
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-white text-2xl hover:scale-110 transition"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form
              className="p-6 space-y-6 my-2"
              onSubmit={(e) => {
                e.preventDefault();
                setShowModal(false);
                setShowSuccessModal(true);
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full h-[50px] pl-3 bg-[#121212] text-white rounded-sm border border-gray-600 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none cursor-pointer"
                    required
                  />
                </div>

                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    className="w-full h-[50px] pl-3 bg-[#121212] text-white rounded-sm border border-gray-600 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none cursor-pointer"
                    required
                  />
                </div>

                <div className="relative">
                  <input
                    type="number"
                    placeholder="Enter Your Number..."
                    className="w-full h-[50px] pl-3 bg-[#121212] text-white rounded-sm border border-gray-600 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none cursor-pointer"
                    required
                  />
                </div>

                <div className="relative">
                  <select
                    required
                    className="w-full h-[50px] appearance-none ps-3 bg-[#121212] border-gray-600 text-white rounded-md border cursor-pointer"
                  >
                    <option hidden>Chose Car Type</option>
                    <option>Lamborghini</option>
                    <option>Rolls Royce</option>
                    <option>Bentley</option>
                  </select>
                </div>

                <div className="relative">
                  <select
                    required
                    className="w-full h-[50px] appearance-none ps-3 bg-[#121212] border-gray-600 text-white rounded-md border cursor-pointer"
                  >
                    <option hidden>Pick-Up Location</option>
                    <option>Dubai</option>
                    <option>Abu Dhabi</option>
                  </select>
                </div>

                <div
                  className="relative w-full flex items-center ps-3 rounded-sm border border-gray-600 cursor-pointer"
                  onClick={openCalender}
                >
                  <DatePicker
                    selected={pickUpDate}
                    onChange={(date) => setPickUpDate(date)}
                    dateFormat="dd mmm yyyy"
                    placeholderText="Pick Up Date"
                    ref={datePickerRef}
                    className={`bg-transparent text-white outline-none cursor-pointer w-full ${
                      !pickUpDate ? "border-gray-600" : ""
                    }`}
                    calendarClassName="dark-datepicker"
                    popperPlacement="bottom-start"
                  />
                  <i className="ri-calendar-line absolute right-2 text-[#e8021f] pointer-events-none"></i>
                </div>

                <div className="relative">
                  <select
                    required
                    className="w-full h-[50px] appearance-none ps-3 bg-[#121212] border-gray-600 text-white rounded-md border cursor-pointer"
                  >
                    <option hidden>Drop-off Location</option>
                    <option>Sharjah</option>
                    <option>Alain</option>
                  </select>
                </div>

                <div className="relative w-full cursor-pointer items-center flex ps-3 rounded-sm border border-gray-600">
                  <DatePicker
                    selected={dropOffDate}
                    onChange={(date) => setPickUpDate(date)}
                    dateFormat="dd mmm yyyy"
                    placeholderText="Drop Off Date"
                    ref={datePickerRef}
                    className={`bg-transparent text-white outline-none cursor-pointer w-full ${
                      !dropOffDate ? "border-gray-600" : ""
                    }`}
                    calendarClassName="dark-datepicker"
                    popperPlacement="bottom-start"
                  />
                  <i className="ri-calendar-line absolute right-2 text-[#e8021f] pointer-events-none"></i>
                </div>
              </div>

              <div className="relative">
                <textarea
                  rows="3"
                  placeholder="Send Message"
                  className="w-full p-3 appearance-none bg-[#121212] text-white rounded-sm border border-gray-600 outline-none cursor-pointer"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-3 text-lg rounded-full bg-red-600 text-white hover:bg-black font-bricolage cursor-pointer transition-colors duration-300"
              >
                Rent Now
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default CarDetails;
