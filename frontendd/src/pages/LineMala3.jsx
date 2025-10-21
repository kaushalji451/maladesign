import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PopupImage from "../components/PopupImage";
const cards = [
  { id: 1, img: "3line1.jpeg", cnt: 2 },
  { id: 2, img: "3line2.jpeg", cnt: 2 },
  { id: 3, img: "3line3.jpeg", cnt: 2 },
  { id: 4, img: "3line4.jpeg", cnt: 3 },
  { id: 5, img: "3line5.jpeg", cnt: 2 },
  { id: 6, img: "3line6.jpeg", cnt: 2 },
  { id: 7, img: "3line7.jpeg", cnt: 2 },
  { id: 8, img: "3line8.jpeg", cnt: 3 },
  { id: 9, img: "3line9.jpeg", cnt: 3 },
  { id: 10, img: "3line10.jpeg" },
  { id: 11, img: "3line11.jpeg" },
  { id: 12, img: "3line12.jpeg", cnt: 2 },
  { id: 13, img: "3line13.jpeg", cnt: 2 },
  { id: 14, img: "3line14.jpeg" },
  { id: 15, img: "3linesingle1.jpeg" },
];

export default function LineMala3() {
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
            {/* Fixed Portrait Box */}
            <div className="w-full h-[420px] overflow-hidden flex justify-center items-center bg-[#0d0d0d]">
              <img
                src={img}
                alt={`Mala design ${id}`}
                className="w-full h-full object-cover "
                loading="lazy"
              />
            </div>

            {/* Code Number */}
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
