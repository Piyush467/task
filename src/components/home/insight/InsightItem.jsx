const InsightItem = ({ number, title, description, elevated }) => {
  return (
    <div 
      className={`
        w-full sm:w-64 md:w-48 lg:w-56 
        text-center md:text-left
        ${elevated ? "md:-mt-12" : ""}
      `}
    >

      {/* Number */}
      <div
        className={`
          ${number === "2" 
            ? "text-6xl sm:text-7xl lg:text-8xl text-white/80" 
            : "text-5xl sm:text-6xl lg:text-7xl text-white/70"
          } 
          font-light leading-none 
          mb-4 sm:mb-5 md:mb-6
        `}
      >
        {number}
      </div>

      {/* Title */}
      <h3 className="text-base sm:text-lg tracking-wide mb-2 sm:mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-xs mx-auto md:mx-0">
        {description}
      </p>

    </div>
  );
};

export default InsightItem;