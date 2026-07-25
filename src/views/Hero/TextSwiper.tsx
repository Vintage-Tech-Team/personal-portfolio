"use client";

import "swiper/css/pagination";
import "swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay } from "swiper/modules";
import style from "./textSwiper.module.css";
import { swiperText } from "@/utils";

export default function TextSwiper() {
  return (
    <div className={style.swiperWrapper}>
      <Swiper
        direction={"vertical"}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        className={style.swiper}
        spaceBetween={0}
        slidesPerView={1}
        allowTouchMove={false}
      >
        {swiperText.map((item) => (
          <SwiperSlide
            key={item.id}
            className="!h-auto !flex !items-center !justify-start !overflow-hidden"
          >
            <p
              className="gradient-text lg:text-[48px] md:text-[40px] sm:text-[32px] text-[24px] font-black w-full text-left leading-tight"
              style={{
                background: "linear-gradient(180deg, #22d3ee 0%, #0891b2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: "1.1",
              }}
            >
              {item.text}
            </p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
