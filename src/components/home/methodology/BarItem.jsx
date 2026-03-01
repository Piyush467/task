const BarItem = ({ height, title, points }) => {
  return (
    <div 
      className={`
        ${height} 
        w-full sm:w-40 md:w-48 lg:w-56 xl:w-64
        bg-linear-to-b from-white/10 to-white/5
        rounded-t-xl
        p-4 sm:p-5 md:p-6
        flex flex-col justify-end
        border border-white/10
        backdrop-blur-sm
      `}
    >
      {/* Title */}
      <h3 
        className="
          text-base sm:text-lg md:text-xl 
          font-semibold text-white 
          mb-3 sm:mb-4
        "
      >
        {title}
      </h3>

      {/* Points */}
      <ul className="space-y-1.5 sm:space-y-2">
        {points.map((point, index) => (
          <li 
            key={index} 
            className="
              text-xs sm:text-sm 
              text-white/60 
              leading-relaxed
              flex items-start gap-2
            "
          >
            <span className="w-1 h-1 bg-white/40 rounded-full mt-1.5 shrink-0"></span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BarItem;