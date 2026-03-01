const InsightHeader = () => {
  return (
    <div 
      className="
        max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl 
        mx-auto 
        text-center 
        mb-12 sm:mb-16 md:mb-20 lg:mb-28
        px-4 sm:px-0
      "
    >

      <p className="text-[10px] sm:text-xs tracking-widest text-white/60 mb-2">
        ▪ THE SOLUTION
      </p>

      <h2 
        className="
          text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
          font-light leading-tight
        "
      >
        <span className="italic">This is</span>{" "}
        <span>Why We Exist</span>
      </h2>

      <p 
        className="
          mt-4 sm:mt-5 md:mt-6 
          text-sm sm:text-base md:text-lg 
          text-white/60 
          leading-relaxed
        "
      >
        Trust transforms everything — engagement, innovation,
        performance, & culture. The Institute of Trusted Leadership
        scales this impact through research-backed methods,
        turning trusted leadership into the global standard.
      </p>

    </div>
  );
};

export default InsightHeader;