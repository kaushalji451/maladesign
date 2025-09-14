import React, { useEffect } from "react";
import Carousel from "../components/Carousel";
import carouselData from "../data/carouselData";
import { Link } from "react-router-dom";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#121212] w-full text-white font-poppins">
      <main className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-4 pb-16">
        {/* Hero Carousel */}
        <Carousel />

        {/* Cards Section */}
        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {carouselData.map(({ id, title, subtitle, image, href }) => (
            <article
              key={id}
              className="bg-[#1a1a1a] rounded-md shadow-lg overflow-hidden flex flex-col"
            >
              <Link
                to={href}
                className="block relative group focus:outline-none focus:ring-4 focus:ring-[#bfa46f]/70"
                aria-label={`${title} - ${subtitle}`}
              >
                {/* Portrait-Friendly Image Box */}
                <div className="w-full h-[420px] overflow-hidden bg-[#0d0d0d]">
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    draggable={false}
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="text-[#d4c89a] mt-1 text-sm">{subtitle}</p>
                  <button
                    type="button"
                    className="mt-4 inline-block bg-[#bfa46f] text-black font-semibold px-4 py-2 rounded-md shadow-md hover:bg-[#d4c89a] transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-[#bfa46f]/80"
                  >
                    View Collection
                  </button>
                </div>
              </Link>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
