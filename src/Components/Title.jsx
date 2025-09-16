const Title = ({ hedar, title, textColor = "#e8021f", span }) => {
  return (
    <>
      <div className="car-categories-content text-center mb-10 lg:mb-14">
        <p
          className="uppercase text-sm tracking-[5px] mb-2 "
          style={{ color: textColor }}
        >
          - {hedar}
        </p>
        <h2 className="text-4xl md:text-5xl font-bold mb-3 text-white font-bricolage">
          {title} <span className="text-[#e8021f] font-bricolage">{span}</span>
        </h2>
      </div>
    </>
  );
};

export default Title;
