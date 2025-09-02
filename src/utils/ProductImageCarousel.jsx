import { Carousel } from "@material-tailwind/react";
 
export function ProductImagecarousel() {
  return (
    <Carousel transition={{ duration: 1 }} autoplay loop className="rounded-b-[50px]">
      <img
        src="https://m.media-amazon.com/images/I/51KMBLVX9cL.jpg"
        alt="image 1"
        className="h-full w-full object-cover"
      />
      <img
        src="https://m.media-amazon.com/images/I/41ofm7fHSNL._SY445_.jpg"
        alt="image 2"
        className="h-full w-full object-cover"
      />
      <img
        src="https://m.media-amazon.com/images/I/41HILjqH3GL._SX385_.jpg"
        alt="image 3"
        className="h-full w-full object-cover"
      />
    </Carousel>
  );
}
