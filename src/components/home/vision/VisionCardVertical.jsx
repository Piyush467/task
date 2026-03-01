export default function VisionCardVertical({ label, title, subtitle }) {
  return (
    <div 
      className="
        relative 
        w-full sm:w-1/3 
        h-48 sm:h-64 md:h-80 lg:h-full xl:h-137.5
        min-w-0
        rounded-xl 
        bg-[rgba(10,10,10,0.64)] 
        backdrop-blur-xl 
        flex flex-col
        border border-white/10
      "
    >

      {/* TOP LABEL BLOCK */}
      <div className="flex flex-col items-center gap-1 sm:gap-2 pt-4 sm:pt-6 md:pt-8 px-2">
        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white"></div>
        <span 
          className="
            text-white 
            text-[8px] sm:text-[10px] md:text-xs 
            font-medium uppercase tracking-wide 
            text-center 
            leading-tight
          "
        >
          {label}
        </span>
      </div>

      {/* CENTER CONTENT (Rotated Block) */}
      <div className="flex-1 flex items-center justify-center relative px-2">

        <div 
          className="
            sm:rotate-90 
            origin-center 
            text-white text-center 
            flex flex-col gap-1 sm:gap-2
          "
        >

          <h4 
            className="
              font-serif 
              text-sm sm:text-base md:text-lg lg:text-xl 
              whitespace-nowrap
            "
          >
            {title}
          </h4>

          <p 
            className="
              text-[10px] sm:text-xs 
              opacity-80 
              whitespace-nowrap
            "
          >
            {subtitle}
          </p>

        </div>

      </div>

      {/* BOTTOM GREEN GLOW */}
      <div 
        className="
          absolute bottom-0 left-0 
          w-full h-12 sm:h-16 md:h-20 
          bg-linear-to-t from-[#0b6a46]/40 to-transparent 
          rounded-b-xl
        "
      ></div>

    </div>
  );
}