import React, { useState } from "react";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";

export function Slider({ children }) {
  const maxSlidesToShow = 4;
  const totalSlides = React.Children.count(children);
  const [currentIndex, setCurrentIndex] = useState(0);

  const indexMax = totalSlides - maxSlidesToShow;

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => Math.max(0, prevIndex - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => Math.min(indexMax, prevIndex + 1));
  };

  if (totalSlides === 0) {
    return <div>Nenhum slide para mostrar</div>;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      <div className="flex items-center justify-between gap-2">
        {totalSlides > maxSlidesToShow && (
          <button
            onClick={prevSlide}
            className="cursor-pointer bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all flex-shrink-0"
            aria-label="Slide anterior"
            disabled={currentIndex === 0}
          >
            <GoChevronLeft className="text-2xl" />
          </button>
        )}

        <div className="relative overflow-hidden flex-grow">
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / totalSlides)}%)`,
              width: `${totalSlides * (100 / maxSlidesToShow)}%`,
            }}
          >
            {React.Children.map(children, (child, index) => (
              <div
                key={index}
                className="flex-shrink-0"
                style={{
                  width: `${100 / totalSlides}%`,
                  padding: "0 8px",
                }}
              >
                {child}
              </div>
            ))}
          </div>
        </div>

        {totalSlides > maxSlidesToShow && (
          <button
            onClick={nextSlide}
            className="cursor-pointer bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all flex-shrink-0"
            aria-label="Próximo slide"
            disabled={currentIndex >= indexMax}
          >
            <GoChevronRight className="text-2xl" />
          </button>
        )}
      </div>
    </div>
  );
}