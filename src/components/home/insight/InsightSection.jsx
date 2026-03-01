import InsightHeader from "./InsightHeader";
import InsightGrid from "./InsightGrid";
import InsightConnector from "./InsightConnector";

const InsightSection = () => {
  return (
    <section className="relative w-full overflow-hidden text-white">

      {/* Background */}
      <div className="absolute inset-0">
        <div className="h-1/2 bg-linear-to-b from-green-900 via-green-950 to-black"></div>
        <div className="h-1/2 bg-black"></div>
      </div>

      <div 
        className="
          relative 
          max-w-7xl mx-auto 
          px-4 sm:px-6 md:px-8 lg:px-12
          pt-16 sm:pt-20 md:pt-28 lg:pt-36 
          pb-16 sm:pb-20 md:pb-28 lg:pb-36
        "
      >

        <InsightHeader />

        <div className="relative">
          <InsightGrid />
          <InsightConnector />
        </div>

      </div>
    </section>
  );
};

export default InsightSection;