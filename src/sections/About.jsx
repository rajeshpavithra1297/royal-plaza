import {
  BadgeCheckIcon,
  Building2,
  Calendar,
  Droplet,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import { Hospital } from "lucide-react";
import { Car } from "lucide-react";

export function About() {
  return (
    <section id="about" className="bg-[#FFFFF]">
      <div className="grid lg:grid-cols-3 lg:gap-10 p-5 md:p-10">
        <div className="leading-8">
          <h1 className="text-xl tracking-[0.3em]  text-[#B63D4D]">ABOUT</h1>
          <p className="text-[#2D2D2D] text-justify ">
            Royal Plaza was established in 2006 as the vision of Mr. Saji
            Abraham, with the goal of creating comfortable, well-maintained
            homes in a convenient and accessible location in Pathanamthitta.
            Designed to meet the needs of individuals and families, Royal Plaza
            offers a range of 1, 2, and 3 bedroom apartments in a peaceful
            residential environment.
          </p>
        </div>

        <div className="leading-8">
          <p className="text-[#2D2D2D] mt-5 text-justify">
            Ideally located in the heart of Pathanamthitta, Royal Plaza is
            situated adjacent to Muthoot Hospital and Amrita Vidyalayam,
            providing residents with easy access to healthcare, education,
            shopping, and other essential services. Over the years, Royal Plaza
            has become a trusted residential address, known for its welcoming
            community, quality upkeep, and prime location.
          </p>
        </div>

        <div className="grid gap-3 grid-cols-2">
          <div className="flex items-center gap-3">
            <Calendar size={30} className="text-[#BFA15A]" />
            <span className="text-sm">Established in 2006</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={30} className="text-[#BFA15A]" />
            <span className="text-sm">Prime Location</span>
          </div>
          <div className="flex items-center gap-3">
            <Building2 size={30} className="text-[#BFA15A]" />
            <span className="text-sm">14 apartments</span>
          </div>
          <div className="flex items-center gap-3">
            <Hospital size={30} className="text-[#BFA15A]" />
            <span className="text-sm">Nearby Hospital</span>
          </div>
          <div className="flex items-center gap-3">
            <Car size={30} className="text-[#BFA15A]" />
            <span className="text-sm">Covered Parking Facility</span>
          </div>
          <div className="flex items-center gap-3">
            <Droplet size={30} className="text-[#BFA15A]" />
            <span className="text-sm">Reliable Water Supply</span>
          </div>
          <div className="flex items-center gap-3">
            <ShoppingBag size={30} className="text-[#BFA15A]" />
            <span className="text-sm">Shopping & Dining Nearby</span>
          </div>

          <div className="flex items-center gap-3">
            <BadgeCheckIcon size={30} className="text-[#BFA15A]" />
            <span className="text-sm">Well Maintained Property</span>
          </div>
        </div>
      </div>
    </section>
  );
}


