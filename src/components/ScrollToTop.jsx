import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-9999 flex h-12 w-12 items-center justify-center rounded-full border border-amber-700 bg-amber-700 text-white shadow-md transition-all duration-300 cursor-pointer  hover:scale-105 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none opacity-0 translate-y-4"
      }`}
    >
      <FaArrowUp className="text-white" />
    </button>
  );
};

export default ScrollToTop;