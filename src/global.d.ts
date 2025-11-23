// CSS, SCSS, SASS importlari uchun
declare module "*.css";
declare module "*.scss";
declare module "*.sass";

// Swiper CSS uchun ham alohida deklaratsiya
declare module "swiper/css";
declare module "swiper/css/pagination";
declare module "swiper/css/navigation";

// JSON fayllar uchun
declare module "*.json" {
  const value: any;
  export default value;
}
