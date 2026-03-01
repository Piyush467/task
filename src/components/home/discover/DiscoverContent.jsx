const DiscoverContent = () => {
  return (
    <div 
      className="
        max-w-full sm:max-w-md md:max-w-lg lg:max-w-130 
        text-white 
        text-center lg:text-left
      "
    >

      {/* Tag */}
      <div className="flex items-center gap-2 mb-3 md:mb-4 justify-center lg:justify-start">
        <div className="w-1.5 h-1.5 bg-white"></div>
        <span className="text-xs md:text-sm font-medium tracking-wide">
          WHAT DRIVES US
        </span>
      </div>

      {/* Heading */}
      <h2 
        className="
          font-serif 
          text-3xl sm:text-4xl md:text-5xl 
          leading-tight md:leading-13 
          mb-3 md:mb-4
        "
      >
        Our North Star
      </h2>

      {/* Subheading */}
      <h3 className="font-serif italic text-xl md:text-2xl mb-3 md:mb-4">
        Vision
      </h3>

      {/* Paragraph */}
      <p 
        className="
          text-white/70 
          text-base md:text-lg 
          leading-6 md:leading-7 
          mb-4 md:mb-6
          max-w-md mx-auto lg:mx-0
        "
      >
        A world in which organizations are led by trust and
        committed to the continuous development of people
        and purpose.
      </p>

      {/* Progress */}
      <div className="flex items-center gap-3 justify-center lg:justify-start">
        <span className="text-xs md:text-sm text-white/60">1/3</span>
        <div className="w-12 md:w-15 h-0.5 bg-white/20 relative">
          <div className="absolute left-0 top-0 h-full w-4 md:w-5 bg-[#0A84FF]" />
        </div>
      </div>

    </div>
  );
};

export default DiscoverContent;