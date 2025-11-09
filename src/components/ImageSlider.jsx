import React, { useState, useEffect } from "react";
import img1 from "../assets/images/section 1.jpg";
import img2 from "../assets/images/section 2.avif";
import img3 from "../assets/images/section 3.jpg";
import img4 from "../assets/images/section 4.jpg";
import img5 from "../assets/images/section 5.jpg";

const images = [img1, img2, img3, img4, img5];

export default function ImageSlider() {
  const [index, setIndex] = useState(0);

  // Auto slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full mt-10 md:mt-16  rounded-xl overflow-hidden">
      {/* Slider container */}
      <div className="relative w-full h-[55vh] sm:h-[55vh] md:h-[80vh] lg:h-screen">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Slide ${i + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"></div>

        {/* Caption */}
        <div className="absolute bottom-8 left-6 md:left-12 text-white drop-shadow-lg">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-semibold">
            Apple TV+ New Releases
          </h2>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={() =>
            setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
          }
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/40 text-white px-3 py-2 md:px-4 md:py-3 rounded-full hover:bg-black/60"
        >
          ❮
        </button>

        <button
          onClick={() => setIndex((prev) => (prev + 1) % images.length)}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/40 text-white px-3 py-2 md:px-4 md:py-3 rounded-full hover:bg-black/60"
        >
          ❯
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 w-full flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all ${
                i === index ? "bg-white scale-110" : "bg-gray-400/70"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
}
