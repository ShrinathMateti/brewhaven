import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "/images/banner1.jpg",
    tag: "SPECIALTY COFFEE HOUSE",
    title: "Exceptional",
    subtitle: "Coffee",
    description:
      "Sourced from the finest coffee regions and crafted by passionate baristas to create unforgettable moments.",
  },
  {
    image:
      "/images/banner2.jpg",
    tag: "FRESHLY ROASTED DAILY",
    title: "Crafted With",
    subtitle: "Passion",
    description:
      "Every bean is carefully selected and expertly roasted to deliver rich flavors and exceptional quality.",
  },
  {
    image:"/images/banner3.jpg",
    tag: "PREMIUM COFFEE EXPERIENCE",
    title: "Start Your Day",
    subtitle: "The Perfect Way",
    description:
      "Enjoy handcrafted beverages, artisan pastries, and a welcoming atmosphere designed for coffee lovers.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background Slider */}
      {slides.map((slide, index) => (
        <motion.img
          key={slide.image}
          src={slide.image}
          alt={slide.title}
          className="absolute inset-0 h-full w-full object-cover"
          animate={{
            opacity: current === index ? 1 : 0,
            scale: current === index ? 1 : 1.08,
          }}
          transition={{
            duration: 1.2,
          }}
        />
      ))}

      {/* Premium Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/45 to-black/70" />

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-5xl px-6 text-center text-white"
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-amber-300 md:text-sm">
            {slides[current].tag}
          </p>

          <h1 className="mb-6 text-5xl font-bold leading-none sm:text-6xl md:text-7xl lg:text-8xl">
            {slides[current].title}
            <br />
            <span className="text-amber-300">{slides[current].subtitle}</span>
          </h1>

          <p className="mx-auto mb-10 max-w-3xl text-base leading-relaxed text-gray-200 md:text-xl">
            {slides[current].description}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#menu"
              className="rounded-full bg-amber-700 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-amber-800"
            >
              Explore Menu
            </a>

            <a
              href="#about"
              className="flex items-center gap-3 rounded-full border border-white/30 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
            >
              Our Story
              <FaArrowRight />
            </a>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3 md:bottom-12">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Slide ${index + 1}`}
            className={`rounded-full transition-all duration-300 ${
              current === index
                ? "h-2 w-10 bg-amber-400"
                : "h-2 w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
