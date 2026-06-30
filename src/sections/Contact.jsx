import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";

export function Contact() {
  return (
    <section id="contact" className="bg-[#EFE7DB] p-5">
      <div className="grid grid-row lg:grid-cols-3 ">
        <div className="flex flex-col justify-self-center item-center">
          <p className="font-poppins text-md tracking-[0.3em] text-gray-600">
            CHACKIZHETHU
          </p>

          <div className="flex flex-row items-end">
            <h1 className=" text-3xl font-playfair md:text-5xl font-bold text-[#B63D4D]">
              ROYAL PLAZA
            </h1>
          </div>

          <p className="text-gray-600 mt-3 leading-7 max-w-sm">
            Providing comfortable rental homes in the heart of Pathanamthitta
            since 2006. <br />
            Designed for families seeking convenience, comfort and a welcoming
            community.
          </p>
        </div>

        <div className="flex flex-col gap-1 md:gap-3 justify-self-center">
          <h2 className="text-xl justify-self-center tracking-[0.3em]  text-[#B63D4D] font-semibold pt-2">
            GET IN TOUCH
          </h2>
          <div className="flex items-center gap-4">
            <div className="w-5 h-5 rounded-full flex items-center justify-center">
              <FaPhoneAlt className="text-[#8B4513]" />
            </div>
            <p className="text-md font-medium">+91 8281096344</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-5 h-5 rounded-full flex items-center justify-center">
              <FaWhatsapp className="text-green-600" />
            </div>
            <p className="text-md  font-medium">+91 8281096344</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-5 h-5 rounded-full flex items-center justify-center">
              <TfiEmail className="text-red-500" />
            </div>
            <p className="text-md font-medium">sajiabrahamca@gmail.com</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-5 h-5 rounded-full flex items-center justify-center">
              <FaMapMarkerAlt className="text-red-500" />
            </div>
            <p className="text-md  font-medium">Pathanamthitta, Kerala</p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-2 lg:gap-6 ">
          <p className="hidden md:block text-gray-500 mt-2 max-w-md">
            Looking for your next home? Contact us for apartment availability,
            rental enquiries, or to schedule a visit. We'd be happy to assist
            you.
          </p>

          <div className="flex flex-row gap-20 ">
            <a
              href="tel:+918281096344"
              className="flex flex-col items-center group"
            >
              <div className="w-20 h-20 rounded-full bg-[#B63D4D] flex items-center justify-center shadow-lg transition duration-300 group-hover:scale-110">
                <FaPhoneAlt size={34} className="text-white" />
              </div>

              <p className="mt-3 text-sm font-medium text-gray-700">Call Us</p>
            </a>

            <a
              href="https://wa.me/918281096344"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center group"
            >
              <div className="w-20 h-20 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg transition duration-300 group-hover:scale-110">
                <FaWhatsapp size={40} className="text-white" />
              </div>

              <p className="mt-3 text-sm font-medium text-gray-700">WhatsApp</p>
            </a>
          </div>
        </div>
      </div>
      <div className="text-[#3D2A20] text-center">
        © 2026 Chackizhethu Royal Plaza. All Rights Reserved.
      </div>
    </section>
  );
}
