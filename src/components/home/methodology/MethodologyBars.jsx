import BarItem from "./BarItem";

const MethodologyBars = () => {
  return (
    <div 
      className="
        flex flex-col sm:flex-row 
        justify-center sm:justify-between 
        items-center sm:items-end 
        gap-8 sm:gap-4 md:gap-6 lg:gap-8
        w-full max-w-full lg:max-w-5xl xl:w-270 
        mx-auto
      "
    >

      <BarItem
        height="h-64 sm:h-80 md:h-[400px] lg:h-[500px] xl:h-[673px]"
        title="Research & Insights"
        points={[
          "Evidence-based leadership models",
          "Continuous innovation",
          "Data-driven understanding",
        ]}
      />

      <BarItem
        height="h-48 sm:h-60 md:h-[300px] lg:h-[380px] xl:h-[460px]"
        title="Training & Development"
        points={[
          "Practical skill-building",
          "Certification programs",
          "Organizational transformation",
        ]}
      />

      <BarItem
        height="h-32 sm:h-40 md:h-[200px] lg:h-[220px] xl:h-[247px]"
        title="Consulting & Implementation"
        points={[
          "Strategic partnership",
          "Custom solutions",
          "Measurable impact",
        ]}
      />

    </div>
  );
};

export default MethodologyBars;