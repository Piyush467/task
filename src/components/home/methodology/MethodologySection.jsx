import MethodologyHeader from "./MethodologyHeader";
import MethodologyBars from "./MethodologyBars";

const MethodologySection = () => {
  return (
    <section className="w-full bg-linear-to-b from-[#0A0A0A] to-[#00264D]">
      <div 
        className="
          w-full max-w-7xl mx-auto 
          py-16 sm:py-20 md:py-28 lg:py-36 
          px-4 sm:px-6 md:px-12 lg:px-16 xl:px-25
        "
      >
        <MethodologyHeader />
        <MethodologyBars />
      </div>
    </section>
  );
};

export default MethodologySection;