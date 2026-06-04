import React from "react";
import { motion } from "framer-motion";
import { GiCoffeeCup } from "react-icons/gi";
import { FaCoffee } from "react-icons/fa";

const SteamLoader = () => {
  return (
    <div className="fixed inset-0 z-99999 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">

        {/* Cup + Steam */}
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-amber-700 text-white shadow-xl">

          {/* Cup Icon */}
          <GiCoffeeCup className="text-3xl" />

          {/* Steam particles */}
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute bottom-14 h-3 w-3 rounded-full bg-amber-700 blur-sm"
              animate={{
                y: [-10, -40],
                opacity: [0, 1, 0],
                scale: [0.8, 1.2, 1],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut",
              }}
              style={{
                left: `${20 + i * 10}px`,
              }}
            />
          ))}
        </div>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-sm font-medium tracking-[0.35em] text-stone-600"
        >
          BREWING EXPERIENCE
        </motion.p>

        {/* Animated dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-2 w-2 rounded-full bg-amber-700"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        {/* Small icon accent */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="text-amber-700 text-xl"
        >
          <FaCoffee />
        </motion.div>
      </div>
    </div>
  );
};

export default SteamLoader;