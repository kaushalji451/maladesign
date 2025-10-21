import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PopupImage from "../components/PopupImage";
const cards = [
  { id: 1, img: "1line1.jpeg", cnt: 3 },
  { id: 2, img: "1line2.jpeg" },
  { id: 3, img: "1line3.jpeg", cnt: 3 },
  { id: 4, img: "1line4.jpeg" },
  { id: 5, img: "1line5.jpeg", cnt: 3 },
  { id: 6, img: "1line6.jpeg" },
  { id: 7, img: "1line7.jpeg" },
];

export default function LineMala1() {
  const [popupImg, setPopupImg] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getLetters = (count) => {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    return alphabet.slice(0, count).split("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#121212] to-[#1a1a2e] flex flex-col items-center px-4 py-12 font-poppins">
      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold tracking-wide mb-12 text-[#d4c89a] border-b-4 border-[#bfa46f] pb-2">
        Mala Designs Collection
      </h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl w-full">
        {cards.map(({ id, img, cnt }) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: id * 0.15 }}
            className="bg-[#1a1a1a] rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-[#bfa46f]/40 hover:shadow-xl transition-all duration-300 border border-[#2a2a2a]"
            onClick={() => setPopupImg(img)}
          >
            {/* Image Box */}
            <div className="w-full h-[420px] bg-[#0d0d0d]">
              <img
                src={img}
                alt={`Mala design ${id}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Code and Letters */}
            <div className="text-center text-[#d4c89a] text-lg font-semibold py-3 bg-[#1a1a1a] select-none space-y-2 flex   items-center ">
              <p className="mt-2 ps-5">Code - {id}</p>
              {cnt && (
                <div className="flex space-x-15  ps-10">
                  {getLetters(cnt).map((letter, index) => (
                    <span key={index} className="text-[#d4c89a] font-semibold">
                      {letter}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
      {popupImg && (
        <PopupImage popupImg={popupImg} setPopupImg={setPopupImg} />
      )}
    </div>
  );
}

