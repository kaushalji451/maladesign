import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Carousel from "../components/Carousel";
import carouselData from "../data/carouselData";
import { Link } from "react-router-dom";
import { useInView } from "framer-motion";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const ref = useInView({ once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#121212] to-[#1a1a2e] w-full text-white font-poppins">
      <motion.main
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Hero Carousel */}
        <Carousel />

        {/* Cards Section */}
        <motion.section
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {carouselData.map(({ id, title, subtitle, image, href }) => (
            <motion.article
              key={id}
              variants={itemVariants}
              className="bg-[#1a1a1a] rounded-xl shadow-xl overflow-hidden flex flex-col group perspective-[1000px]"
              whileHover={{ scale: 1.02, rotateX: 5, rotateY: 5, y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Link
                to={href}
                className="block relative focus:outline-none focus:ring-4 focus:ring-[#bfa46f]/30"
                aria-label={`${title} - ${subtitle}`}
              >
                {/* Portrait-Friendly Image Box */}
                <div className="w-full h-[300px] sm:h-[350px] lg:h-[420px] overflow-hidden bg-[#0d0d0d] relative">
                  <motion.img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    draggable={false}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  {/* Subtle gradient overlay on image for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <motion.h3
                    className="text-xl sm:text-2xl font-bold text-white mb-2"
                    whileHover={{ color: "#d4c89a" }}
                  >
                    {title}
                  </motion.h3>
                  <motion.p
                    className="text-[#d4c89a] mt-1 text-sm flex-grow"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {subtitle}
                  </motion.p>
                  <motion.div className="mt-4">
                    <motion.button
                      type="button"
                      className="w-full bg-gradient-to-r from-[#bfa46f] to-[#d4c89a] text-black font-semibold px-4 py-2 rounded-lg shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#bfa46f]/50 transition-all duration-300"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      View Collection
                    </motion.button>
                  </motion.div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.section>
      </motion.main>
    </div>
  );
}
