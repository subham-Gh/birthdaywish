import { useEffect, useState } from "react";

const slides = [
  {
    image: "/src/assets/slide1.png",
    message: "Today isn’t just your birthday… it’s the day the world got brighter 💖",
  },
  {
    image: "/src/assets/slide2.png",
    message: "Your smile can turn ordinary moments into magic ✨",
  },
  {
    image: "/src/assets/slide3.png",
    message: "You are beauty, kindness, and warmth — all in one 🌸",
  },
  {
    image: "/src/assets/slide4.png",
    message: "Every year you grow older… and somehow even more perfect 😌",
  },
  {
    image: "/src/assets/slide5.png",
    message: "Happy Birthday to the one who makes my world feel like home ❤️",
  },
];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6800); // 34 sec total ÷ 5 slides

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-all duration-[2500ms] ease-in-out
          ${i === index ? "opacity-100 scale-105" : "opacity-0 scale-100"}`}
        >
          {/* Image */}
          <img
            src={slide.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/35" />

          {/* Message */}
          <div className="absolute bottom-36 w-full px-6 flex justify-center z-10">
            <p
              className="
                text-center text-2xl md:text-3xl font-extrabold
                bg-gradient-to-r from-pink-300 via-yellow-200 to-purple-300
                bg-clip-text text-transparent
                drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]
                max-w-lg
              "
            >
              {slide.message}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
