import React from "react";
import { Link } from "react-router-dom";
import { link_url, socialmedia } from "../assets/assets";
import Index from "../Pages";

const Footer = () => {
  return (
    <>
      <footer className="text-white lg:px-[12%] px-[8%] pt-16 flex justify-center items-center flex-col">
        <div className="border-b border-[#222] pb-8 w-full text-white px-4 md:px-0">
          <div className="flex flex-col md:flex-row md:space-x-10 space-y-10 md:space-y-0">
            <div className="flex-1">
              <Link to="/" className="text-4xl font-bold logo font-bricolage">
                Ride<span className="text-red-600">lux.</span>
              </Link>
              <p className="text-[#999] mb-6 md:w-[90%] w-full mt-2">
                Rent a car imperdiet sapien potttito the bibenum ellentesue the
                commodo erat nesuen.
              </p>
              <div className="flex gap-4">
                {socialmedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="border border-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-red-600 hover:text-black transition-colors duration-300"
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <h4 className="text-2xl font-semibold font-bricolage mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2 text-[#999] footer-menu relative">
                {link_url.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.to}
                      className="hover:text-red-600 relative transition duration-300 font-bricolage"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1">
              <h4 className="text-2xl font-semibold font-bricolage mb-4">
                Subscribe
              </h4>
              <p className="text-[#999] mb-4 text-sm">
                Want to be notified about our services? Just sign up and we'll
                send you a notification by email.
              </p>
              <div className="flex items-center border border-red-600 rounded-full px-4 py-2">
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  required
                  className="bg-transparent outline-none text-white placeholder:text-[#aaa] flex-1"
                />
                <button
                  type="submit"
                  className="bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center"
                >
                  <i className="ri-arrow-right-up-line"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="text-[#999] text-center text-balance text-base relative py-6">
          <p className="font-bricolage">
            &copy; 2025. All Rights Reserved.{" "}
            <a href="#" className="text-white font-bricolage">
              UIcode
            </a>
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
