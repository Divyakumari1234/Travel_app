"use client";

import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";
import { destinationData } from "@/app/data/data";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 5,
    slidesToSlide: 1,
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 2,
    slidesToSlide: 2,
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
};

const DestinationSlider = () => {
  return (
    <Carousel
      responsive={responsive}
      infinite={true}
      autoPlay={true}
      autoPlaySpeed={5000}
      keyBoardControl={true}
      arrows={true}
    >
      {destinationData.map((data) => {
        return (
          <div key={data.id} className="m-3">
            <div className="relative h-[420px] rounded-2xl overflow-hidden">
              <Image
                src={data.image}
                alt={data.country}
                fill
                className="object-cover"
              />
            </div>

            <h1 className="text-lg font-bold mt-4">{data.country}</h1>
            <p className="text-sm text-gray-500">
              {data.travelers} Travelers
            </p>
          </div>
        );
      })}
    </Carousel>
  );
};

export default DestinationSlider;
