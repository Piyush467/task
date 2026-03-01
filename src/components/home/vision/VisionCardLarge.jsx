import lucaImage from "../../../assets/image.png";
import { ArrowUpRight } from "lucide-react";

export default function VisionCardLarge() {
  return (
    <div 
      className="
        relative 
        w-full h-auto lg:h-full xl:h-137.5
        rounded-xl 
        border border-[rgba(0,128,255,0.32)] 
        bg-[rgba(10,10,10,0.64)] 
        backdrop-blur-xl 
        overflow-hidden 
        flex flex-col
      "
    >

      {/* Top Badge */}
      <div 
        className="
          absolute top-0 left-0 
          bg-[rgba(0,128,255,0.42)] 
          backdrop-blur-xl 
          px-3 sm:px-4 md:px-5 
          py-2 sm:py-3 md:py-4 
          text-white 
          text-[10px] sm:text-xs 
          uppercase 
          rounded-br-xl 
          z-10
        "
      >
        Open to All
      </div>

      {/* Image Section */}
      <div className="w-full h-48 sm:h-56 md:h-64 lg:h-72 xl:h-82.5">
        <img
          src={lucaImage}
          alt="Luca Preview"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Bottom Content Panel */}
      <div 
        className="
          flex-1 
          bg-[#0A0A0A]/80 
          px-4 sm:px-6 md:px-8 
          py-4 sm:py-5 md:py-6 
          flex flex-col 
          justify-between
          gap-2 sm:gap-3
        "
      >

        {/* Title Row */}
        <div className="flex items-start justify-between">
          <h3 
            className="
              font-serif 
              text-lg sm:text-xl md:text-2xl 
              text-white
            "
          >
            LUCA The Leader
          </h3>

          <ArrowUpRight 
            size={16} 
            className="text-white mt-1 sm:w-4.5 sm:h-4.5" 
          />
        </div>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-white/80">
          Where Leadership Awareness Begins
        </p>

        {/* Description */}
        <p 
          className="
            text-[10px] sm:text-xs 
            text-white/60 
            leading-relaxed
          "
        >
          Our flagship CSR initiative bringing trusted leadership awareness to
          communities, organizations, and emerging leaders. Start your journey
          with free resources, assessments, and community connection.
        </p>
      </div>
    </div>
  );
}