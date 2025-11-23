import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules"; // Swiper 12 uchun modul
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import ImgSwiper from "./ImgSwiper/SwiperImg.json";

export default function SwiperComponents() {
  return (
    <>
      <div className="mt-3">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          spaceBetween={10}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
          }}
          className="mySwiper rounded-md"
        >
          {ImgSwiper.map((item: { id: number; img: string }) => (
            <SwiperSlide key={item.id}>
              <img
                src={item.img}
                alt={`Slide ${item.id}`}
                className="w-full h-[500px] object-cover rounded-md"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
