import Header from "./Header";
import HeaderContent from "./HeaderContent";
import HeroFoot from "./HeroFoot";

const HeroSection = () => {
  return (
    <section 
      className="
        relative 
        min-h-screen 
        lg:h-208 
        px-4 sm:px-6 md:px-12 lg:px-25 
        bg-[#0A0A0A] 
        flex flex-col 
        overflow-hidden
      "
    >

      {/* Background Gradient Glow */}
      <div 
        className="
          absolute inset-0 
          bg-[radial-gradient(circle_at_70%_40%,#0f9f7a_0%,#00264D_40%,#0A0A0A_70%)] 
          opacity-60
        "
      />

      <div className="relative z-10 flex flex-col h-full">
        <Header />
        <HeaderContent />
        <HeroFoot />
      </div>

    </section>
  );
};

export default HeroSection;