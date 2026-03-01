const MethodologyHeader = () => {
  return (
    <div 
      className="
        flex flex-col lg:flex-row 
        justify-between 
        items-start 
        gap-6 sm:gap-8 lg:gap-12
        mb-12 sm:mb-16 md:mb-20 lg:mb-30
      "
    >

      {/* LEFT */}
      <div className="max-w-full sm:max-w-md lg:max-w-130">

        <p className="text-xs sm:text-sm tracking-wide text-white mb-3 sm:mb-4">
          ▪ OUR METHODOLOGY
        </p>

        <h2 
          className="
            text-3xl sm:text-4xl md:text-5xl lg:text-[56px] 
            leading-tight lg:leading-16 
            text-white 
            font-serif 
            font-light
          "
        >
          How We Transform
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          Leadership
        </h2>

      </div>

      {/* RIGHT */}
      <div className="w-full lg:w-138 lg:pt-15">
        <p 
          className="
            text-sm sm:text-base 
            leading-6 sm:leading-7 
            text-white/70
          "
        >
          Trusted leadership isn't built on theory alone. Our integrated approach combines rigorous research,
          practical training to create lasting organizational change.
        </p>
      </div>

    </div>
  );
};

export default MethodologyHeader;