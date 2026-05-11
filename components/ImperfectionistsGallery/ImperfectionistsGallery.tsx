"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import styles from "./ImperfectionistsGallery.module.scss";

const slides = [
  {
    src:   "/camera.webp",
    label: "",
  },
];

export function ImperfectionistsGallery() {
  return (
    <div className={styles.wrap}>
      <Swiper
        className={styles.swiper}
        modules={[Autoplay]}
        slidesPerView={1.15}
        spaceBetween={16}
        centeredSlides
        loop
        autoplay={{ delay: 4200, disableOnInteraction: false }}
        breakpoints={{
          768: { slidesPerView: 2.2, spaceBetween: 24 },
        }}
      >
        {slides.map((s) => (
          <SwiperSlide key={s.label}>
            <div className={styles.slide}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt="" />
            </div>
            <p className={styles.caption}>{s.label}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
