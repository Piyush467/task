import FounderContent from "./FounderContent";

const FounderSection = () => {
  return (
    <section className="relative w-full max-w-7xl mx-auto">

      {/* Background */}
      <div
        className="
          absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_25%_40%,rgba(0,160,80,0.6)_0%,rgba(0,100,50,0.45)_30%,rgba(0,50,25,0.35)_50%,transparent_75%),
              radial-gradient(ellipse_at_85%_85%,rgba(0,90,200,0.35)_0%,transparent_60%),
              linear-gradient(to_bottom,#000000_0%,#031a14_100%)]
        "
      />

      <div className="relative w-full max-w-7xl mx-auto">

        {/* ===== TOP ROW ===== */}
        <div className="flex flex-col md:flex-row">

          {/* TOP LEFT */}
          <div 
            className="
              w-full md:w-1/2 
              h-auto md:h-94 
              flex items-center 
              px-4 sm:px-8 md:px-12 lg:px-25 
              py-12 md:py-0
            "
          >
            <div>
              <p className="text-xs tracking-widest text-white/70 mb-3 md:mb-4">
                ▪ MEET OUR FOUNDER
              </p>

              <h2 
                className="
                  text-3xl sm:text-4xl md:text-5xl lg:text-[54px] 
                  leading-tight md:leading-14.5 
                  font-serif text-white
                "
              >
                Leslie Martinich
              </h2>
            </div>
          </div>

          {/* TOP RIGHT IMAGE */}
          <div className="w-full md:w-1/2 h-64 sm:h-80 md:h-94">
            <img
              src="/founder.png"
              alt="Founder"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

        {/* ===== BOTTOM ROW ===== */}
        <div className="flex flex-col md:flex-row">

          {/* BOTTOM LEFT */}
          <div 
            className="
              w-full md:w-1/2 
              min-h-64 md:h-94 
              px-4 sm:px-8 md:px-12 lg:px-25 
              py-10 md:py-20 
              bg-[linear-gradient(135deg,#063f2c,#0b6a46)] 
              text-white 
              flex items-center
            "
          >
            <FounderContent />
          </div>

          {/* BOTTOM RIGHT */}
          <div 
            className="
              w-full md:w-1/2 
              min-h-32 md:h-94 
              px-4 sm:px-8 md:px-12 lg:px-25 
              py-10 md:py-20 
              bg-[linear-gradient(135deg,#0b6a46,#063f2c)] 
              text-white 
              flex items-center md:items-start
              justify-center md:justify-start
            "
          >
            <h3 
              className="
                text-2xl sm:text-3xl md:text-4xl 
                font-serif 
                flex items-center gap-2
                cursor-pointer
                hover:opacity-80 transition-opacity
              "
            >
              Meet Leslie
              <span>↗</span>
            </h3>
          </div>

        </div>

        {/* ===== BOTTOM NUMBER NAV ===== */}
        <div 
          className="
            h-auto py-4 md:h-19.75 
            flex items-center justify-center 
            bg-[linear-gradient(to_right,#063f2c,#0b6a46)] 
            text-white
          "
        >
          <div className="flex items-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm tracking-widest">

            <span>01</span>

            {/* DOUBLE DOT LINE - Responsive */}
            <div className="flex flex-col gap-1">
              <div className="flex gap-0.5 sm:gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={`a-${i}`} className="w-1 h-1 bg-white/40 rounded-full hidden sm:block" />
                ))}
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={`a-m-${i}`} className="w-1 h-1 bg-white/40 rounded-full sm:hidden" />
                ))}
              </div>
              <div className="flex gap-0.5 sm:gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={`b-${i}`} className="w-1 h-1 bg-white/40 rounded-full hidden sm:block" />
                ))}
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={`b-m-${i}`} className="w-1 h-1 bg-white/40 rounded-full sm:hidden" />
                ))}
              </div>
            </div>

            <span>02</span>

            {/* DOUBLE DOT LINE - Responsive */}
            <div className="flex flex-col gap-1">
              <div className="flex gap-0.5 sm:gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={`c-${i}`} className="w-1 h-1 bg-white/40 rounded-full hidden sm:block" />
                ))}
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={`c-m-${i}`} className="w-1 h-1 bg-white/40 rounded-full sm:hidden" />
                ))}
              </div>
              <div className="flex gap-0.5 sm:gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={`d-${i}`} className="w-1 h-1 bg-white/40 rounded-full hidden sm:block" />
                ))}
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={`d-m-${i}`} className="w-1 h-1 bg-white/40 rounded-full sm:hidden" />
                ))}
              </div>
            </div>

            <span>03</span>

          </div>
        </div>

      </div>
    </section>
  );
};

export default FounderSection;