// components/Hotel/Hotel.tsx
import React from "react";
import SectionHeading from "../../Helper/SectionHeading";
import HotelCard from "./HotelCard";
import { hotelsData } from "@/app/data/data";

const Hotel = () => {
  return (
    <div className="pt-20 pb-20">
      <SectionHeading heading="Recommended Hotels" />

      <div className="w-[90%] sm:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-center mt-16">
        {hotelsData.map((data) => {
          return (
            <div key={data.id}>
              <HotelCard hotel={data} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Hotel;
