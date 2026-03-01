export default function HeroContent() {
  return (
    <div 
      className="
        w-full max-w-7xl mx-auto 
        pt-12 sm:pt-16 md:pt-24 lg:pt-32 
        pb-12 sm:pb-16 md:pb-20 lg:pb-24 
        relative
        flex-1
        flex flex-col justify-center
      "
    >

      {/* LEFT BLOCK */}
      <div className="max-w-full sm:max-w-md md:max-w-xl lg:max-w-175">

        {/* Tag */}
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 md:mb-6">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 bg-white"></div>
          <span 
            className="
              text-white 
              text-[10px] sm:text-xs md:text-[13px] lg:text-[14px] 
              tracking-wide
            "
          >
            BUILT ON SOLID GROUND
          </span>
        </div>

        {/* Heading */}
        <h1 
          className="
            font-serif text-white 
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] 
            leading-tight sm:leading-tight md:leading-tight lg:leading-18
          "
        >
          Building Leaders - <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          <span className="italic text-white/70">the</span> World Can Trust.
        </h1>

      </div>

      {/* RIGHT PARAGRAPH */}
      <div 
        className="
          relative lg:absolute 
          mt-6 sm:mt-8 md:mt-10 lg:mt-44 
          right-auto lg:right-0 xl:right-10 
          top-auto lg:top-65 
          w-full sm:max-w-md md:max-w-lg lg:w-115
        "
      >
        <p 
          className="
            text-white 
            text-sm sm:text-base md:text-lg lg:text-[20px] 
            leading-relaxed sm:leading-relaxed md:leading-6 lg:leading-7
            text-left lg:text-right
          "
        >
          Where purpose meets people. Where organizations transform
          through trusted leadership, continuous learning, & human
          responsibility.
        </p>
      </div>

    </div>
  );
}