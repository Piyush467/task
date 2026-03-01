const InsightConnector = () => {
  return (
    <div className="relative max-w-sm sm:max-w-md md:max-w-3xl lg:max-w-4xl mx-auto hidden md:block">

      {/* Double Dotted Line */}
      <div className="flex flex-col gap-1 items-center overflow-hidden">

        <div className="flex gap-1">
          {Array.from({ length: 70 }).map((_, i) => (
            <div 
              key={`t-${i}`} 
              className="w-1 h-1 bg-white/40 rounded-full shrink-0" 
            />
          ))}
        </div>

        <div className="flex gap-1">
          {Array.from({ length: 70 }).map((_, i) => (
            <div 
              key={`b-${i}`} 
              className="w-1 h-1 bg-white/40 rounded-full shrink-0" 
            />
          ))}
        </div>

      </div>

      {/* Vertical Lines (Going UP from dotted line) */}
      <div className="absolute left-1/4 -top-16 md:-top-20 w-px h-16 md:h-20 bg-white/60"></div>
      <div className="absolute left-1/2 -translate-x-1/2 -top-20 md:-top-24 w-px h-20 md:h-24 bg-white/60"></div>
      <div className="absolute right-1/4 -top-16 md:-top-20 w-px h-16 md:h-20 bg-white/60"></div>

    </div>
  );
};

export default InsightConnector;