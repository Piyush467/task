export default function VisionHeader() {
  return (
    <div 
      className="
        flex flex-col items-center 
        gap-4 sm:gap-5 md:gap-6 lg:gap-7 
        text-center 
        w-full
        px-4 sm:px-0
      "
    >
      {/* Tag */}
      <div 
        className="
          flex items-center gap-2 
          text-white 
          text-[10px] sm:text-xs 
          font-medium uppercase tracking-wide
        "
      >
        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white"></div>
        Built on Solid Ground
      </div>

      {/* Heading */}
      <h2 
        className="
          font-serif text-white 
          text-3xl sm:text-4xl md:text-5xl lg:text-[56px] 
          leading-tight lg:leading-[110%]
        "
      >
        One Vision.
        <br />
        Four Pathways to Impact.
      </h2>

      {/* Description */}
      <p 
        className="
          text-white 
          text-sm sm:text-base md:text-lg lg:text-[20px] 
          leading-relaxed lg:leading-[140%] 
          max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl xl:max-w-211
        "
      >
        The Institute of Trusted Leadership operates through an integrated
        ecosystem of specialized divisions, each designed to address different
        aspects of leadership development and organizational transformation.
      </p>
    </div>
  );
}