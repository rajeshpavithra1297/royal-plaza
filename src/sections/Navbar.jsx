import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function menuClick() {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        id="navbar"
        className=" grid grid-cols-[70%_30%] lg:grid-cols-2 bg-white"
      >
        <div className="hidden lg:flex flex-col justify-self-center item-center">
          <p className="font-poppins text-md tracking-[0.3em] text-gray-600">
            CHACKIZHETHU
          </p>

          <div className="flex flex-row items-end">
            <h1 className="text-3xl font-playfair lg:text-5xl font-bold text-[#B63D4D]">
              ROYAL PLAZA
            </h1>
          </div>
        </div>

        <img
          src="/logo.png"
          className="lg:hidden block w-full h-full obect-cover px-8"
        ></img>

        <div className="hidden lg:flex justify-self-center items-center gap-10">
          <a
            href="#about"
            className="px-4 py-2 rounded-full text-lg text-gray-700 font-medium
                    hover:bg-[#F2E4D8]
                    hover:text-[#B63D4D]
                    transition-all duration-300"
          >
            About
          </a>
          <a
            href="#unitTypes"
            className="px-4 py-2 rounded-full text-gray-700 font-medium text-lg
                    hover:bg-[#F2E4D8]
                    hover:text-[#B63D4D]
                    transition-all duration-300"
          >
            Apartments
          </a>
          <a
            href="#location"
            className="px-4 py-2 rounded-full text-gray-700 font-medium text-lg
                    hover:bg-[#F2E4D8]
                    hover:text-[#B63D4D]
                    transition-all duration-300"
          >
            Location
          </a>
          <a
            href="#contact"
            className="px-4 py-2 rounded-full text-gray-700 font-medium text-lg
                    hover:bg-[#F2E4D8]
                    hover:text-[#B63D4D]
                    transition-all duration-300"
          >
            Contact Us
          </a>
        </div>

        <div className="lg:hidden flex justify-end ">
          <button onClick={menuClick}>
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F5F0]/10 p-2 bg-white">
          <div className="container flex flex-col items-start ml-5 gap-1">
            <button>
              <a href="#about" className="text-[#B63D4D]">
                About
              </a>
            </button>
            <button>
              <a href="#unitTypes " className="text-[#B63D4D] ">
                Apartments
              </a>
            </button>
            <button>
              <a href="#location " className="text-[#B63D4D] ">
                Location
              </a>
            </button>
            <button>
              <a href="#contact " className="text-[#B63D4D] ">
                Contact Us
              </a>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
