import { Eye, Target, Trophy } from "lucide-react";
import DiscoverContent from "./DiscoverContent";

const DiscoverSection = () => {
  return (
    <section className="relative w-full overflow-hidden">

      {/* Background */}
      <div
        className="
          absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_20%_30%,rgba(0,160,80,0.6)_0%,rgba(0,80,40,0.4)_40%,transparent_70%),
              radial-gradient(ellipse_at_90%_90%,rgba(0,90,200,0.4)_0%,transparent_60%),
              linear-gradient(to_bottom,#000000_0%,#031a14_100%)]
        "
      />

      <div 
        className="
          max-w-7xl mx-auto 
          px-4 sm:px-6 md:px-12 lg:px-16 xl:px-25 
          py-12 sm:py-16 md:py-20 lg:py-25
        "
      >

        <div 
          className="
            flex flex-col lg:flex-row 
            items-center 
            gap-8 md:gap-12 lg:gap-16 xl:gap-21
          "
        >

          {/* LEFT VISUAL SIDE */}
          <div 
            className="
              relative 
              w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-112.75 
              h-64 sm:h-72 md:h-80 lg:h-111 
              flex items-center justify-center
              order-2 lg:order-1
            "
          >

            {/* Dotted Circle Container */}
            <div
              className="
                relative
                w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-90 lg:h-90
                rounded-full
                border border-dashed border-white/20
                flex items-center justify-center
                bg-[radial-gradient(circle,rgba(0,180,90,0.15),transparent_70%)]
              "
            >
              {/* Compass Star - Center */}
              <svg
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-22.5 lg:h-22.5"
                viewBox="0 0 24 24"
                fill="white"
              >
                <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" />
              </svg>

              {/* TOP - Eye Icon (12 o'clock position) */}
              <div
                className="
                  absolute 
                  top-0 left-1/2 
                  -translate-x-1/2 -translate-y-1/2
                  w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16
                  rounded-full
                  bg-[#0A84FF]
                  flex items-center justify-center
                  shadow-lg
                "
              >
                <Eye className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
              </div>

              {/* BOTTOM LEFT - Target Icon (7 o'clock position) */}
              <div
                className="
                  absolute
                  bottom-[12%] left-[12%]
                  -translate-x-1/2 translate-y-1/2
                  w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18
                  rounded-full
                  bg-white/10
                  backdrop-blur-md
                  flex items-center justify-center
                "
              >
                <Target className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white/80" />
              </div>

              {/* BOTTOM RIGHT - Trophy Icon (5 o'clock position) */}
              <div
                className="
                  absolute
                  bottom-[12%] right-[12%]
                  translate-x-1/2 translate-y-1/2
                  w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-18 lg:h-18
                  rounded-full
                  bg-white/10
                  backdrop-blur-md
                  flex items-center justify-center
                "
              >
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white/80" />
              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="order-1 lg:order-2 w-full lg:flex-1">
            <DiscoverContent />
          </div>

        </div>
      </div>

    </section>
  );
};

export default DiscoverSection;