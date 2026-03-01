const HeroFoot = () => {
  return (
    <div 
      className="
        mt-auto
        h-16 sm:h-20 md:h-24 lg:h-26.25 
        border-t border-[#FFFFFF29] 
        flex items-center justify-between
        px-0
      "
    >

      <p className="text-xs sm:text-sm text-white/60">
        Scroll to Discover
      </p>

      <div className="animate-bounce text-white text-lg sm:text-xl">
        ↓
      </div>

    </div>
  );
};

export default HeroFoot;