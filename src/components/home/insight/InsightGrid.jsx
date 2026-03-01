import InsightItem from "./InsightItem";

const InsightGrid = () => {
  return (
    <div 
      className="
        relative 
        flex flex-col md:flex-row 
        justify-center md:justify-between 
        items-center md:items-end
        gap-12 md:gap-6 lg:gap-8
        max-w-sm sm:max-w-md md:max-w-3xl lg:max-w-4xl 
        mx-auto 
        mb-12 sm:mb-16 md:mb-20 lg:mb-24
      "
    >

      <InsightItem
        number="1"
        title="ITL APPROACH"
        description="Evidence-based methodology combining research,
        training, and consulting to build trusted leaders."
      />

      <InsightItem
        number="2"
        title="OUR ECOSYSTEM"
        description="Four integrated divisions delivering comprehensive
        leadership solutions from awareness to transformation."
        elevated
      />

      <InsightItem
        number="3"
        title="GLOBAL IMPACT"
        description="UN SDG-aligned programs ensuring every initiative
        creates measurable social value."
      />

    </div>
  );
};

export default InsightGrid;