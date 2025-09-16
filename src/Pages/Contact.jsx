import Header from "../Components/Header";
import { contacts } from "../assets/assets";

const Contact = () => {
  return (
    <>
      <Header hedar="Get In Touch" span="Contact" title="Us" />
      <div className="contact-wrapper lg:px-[12%] px-[8%] pb-[150px]">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 w-full gap-12">
          {contacts.map((item, index) => (
            <div
              key={index}
              className="contact-item w-full group overflow-hidden relative bg-[#222222] p-12 text-white rounded-xl "
            >
              <i
                className={`fa-solid ${item.icon} text-red-600 text-5xl group-hover:text-white transition-colors duration-300`}
              ></i>
              <h4 className="font-bricolage text-2xl lg:text-4xl font-semibold mt-8 mb-2 group-hover:text-white">
                {item.title}
              </h4>
              <p className="text-[#999] text-base xl:text-xl group-hover:text-white">
                {item.detail}
              </p>
              <i className={`fa-solid ${item.icon} contact-item-icon `}></i>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:px-[12%] px-[8%] pb-[150px]">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-white text-3xl font-semibold mb-8 text-center">
              Get In Touch
            </h2>
            <form className="space-y-5 contact-inputs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="number"
                  placeholder="Your Number"
                  className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none"
                />
              </div>
              <textarea
                rows={5}
                placeholder="Message"
                className="bg-[#222222] text-white placeholder-gray-400 rounded-md px-6 py-5 w-full outline-none"
              ></textarea>

              <button
                type="submit"
                className="bg-red-500 hover:bg-white hover:text-black text-white font-bricolage px-14 py-4 text-xl rounded-full font-normal transition duration-300"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="w-full h-[400px] rounded-2xl overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d72525.10615892638!2d73.17116671543728!3d22.317105704487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8ab91a3ddab%3A0xac39d3bfe1473fb8!2sVadodara%2C%20Gujarat!5e1!3m2!1sen!2sin!4v1757955880112!5m2!1sen!2sin"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
