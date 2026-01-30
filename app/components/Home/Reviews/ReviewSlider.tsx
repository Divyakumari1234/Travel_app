"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper/modules";
import { reviewData } from "@/app/data/data";
import Image from "next/image";
import { FaStar } from "react-icons/fa";

const ReviewSlider = () => {
  return (
    <div className="w-full px-4">
      <Swiper
        effect={"cards"}
        grabCursor={true}
        modules={[EffectCards]}
        className="md:w-[450px] md:h-[350px] w-full h-[320px] mx-auto"
      >
        {reviewData.map((data) => {
          return (
            <SwiperSlide key={data.id} className="bg-white rounded-3xl block">
              <div className="w-[80%] mx-auto mt-10 sm:mt-16">
                <p className="text-xs sm:text-sm md:text-base font-semibold">
                  {data.review}
                </p>

                <div className="flex items-center mt-4">
                  <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600" />
                  <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600" />
                  <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600" />
                  <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600" />
                  <FaStar className="md:w-6 md:h-6 w-3 h-3 text-yellow-600" />
                </div>

                <div className="mt-8 sm:mt-10">
                  <div className="flex items-center space-x-4">
                    <Image
                      src={data.image}
                      width={60}
                      height={60}
                      alt="client"
                      className="rounded-full object-cover"
                      style={{ width: 60, height: 60 }}
                    />
                    <div>
                      <p className="text-sm sm:text-lg font-semibold">
                        {data.name}
                      </p>
                      <p className="text-gray-600 text-xs sm:text-base">
                        Web Developer
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default ReviewSlider;
