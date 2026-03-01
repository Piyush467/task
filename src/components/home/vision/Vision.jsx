import VisionHeader from "./VisionHeader";
import VisionCardLarge from "./VisionCardLarge";
import VisionCardVertical from "./VisionCardVertical";

export default function Vision() {
  return (
    <section 
      className="
        relative w-full 
        flex justify-center 
        py-12 sm:py-16 md:py-20 lg:py-25 
        px-4 sm:px-6 md:px-8
        overflow-hidden
      "
    >

      {/* Top Dark Blue Background */}
      <div className="absolute inset-0 bg-linear-to-b from-[#00264D] via-[#001a33] to-black"></div>

      {/* Bottom Green Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 sm:h-48 md:h-64 bg-linear-to-t from-[#0b6a46]/60 to-transparent"></div>

      <div 
        className="
          relative 
          w-full max-w-7xl xl:w-270 
          flex flex-col items-center 
          gap-10 sm:gap-16 md:gap-20 lg:gap-25
        "
      >
        <VisionHeader />

        {/* Cards Container */}
        <div 
          className="
            flex flex-col lg:flex-row 
            gap-4 sm:gap-5 md:gap-6 
            w-full 
            min-h-fit lg:h-auto xl:h-137.5
          "
        >
          {/* Large Card */}
          <div className="w-full lg:w-1/2 xl:w-143">
            <VisionCardLarge />
          </div>

          {/* Vertical Cards Container */}
          <div 
            className="
              flex flex-row lg:flex-row
              gap-3 sm:gap-4 md:gap-6
              w-full lg:flex-1
            "
          >
            <VisionCardVertical
              label="FOR ORGANIZATIONS"
              title="MARTINICH CONSULTING"
              subtitle="Strategic Leadership Partnerships"
            />

            <VisionCardVertical
              label="FOR INDIVIDUALS & TEAMS"
              title="MARTINICH INSTITUTE"
              subtitle="Learning That Transforms"
            />

            <VisionCardVertical
              label="FOR RESEARCH & INNOVATION"
              title="MARTINICH R&D"
              subtitle="Innovation Meets Insight"
            />
          </div>
        </div>
      </div>
    </section>
  );
}