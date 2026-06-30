import { useState, useEffect } from "react";

const images = ["/trial.jpeg", "/hero2.jpeg", "/hero.jpeg"];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        return (prev + 1) % images.length;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className=" relative  h-[80vh] overflow-hidden">
      {images.map((img, id) => {
        return (
          <img
            key={id}
            src={img}
            alt="Royal Plaza"
            className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-2000 ${id === index ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}

      <div
        className="hidden lg:block absolute left-10
    top-1/3 rounded-4xl max-w-sm p-4 bg-white/90 shadow-3xl  "
      >
        <img src="/logo.png" className="w-auto h-auto obect-contain"></img>
        <p className="text-[#BFA15A] uppercase text-sm tracking-[0.2em] font-medium ">
          Established in 2006
        </p>
        <h1 className="text-xl font-semibold text-[#6B1416] tracking-[0.1em] leading-tight">
          Your Home in the Heart of Pathanamthitta
        </h1>
        <p className="text-gray-700 text-md leading-8">
          All apartments are available exclusively for rent.
        </p>
      </div>
    </section>
  );
}

{
  /* <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDFC]/30 to-transparent"></div>  */
}
