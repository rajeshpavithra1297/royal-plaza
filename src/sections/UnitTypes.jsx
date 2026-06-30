import {
  AreaChartIcon,
  Bath,
  BedDoubleIcon,
  TreesIcon,
} from "lucide-react";

const unitTypes = [
  {
    type: "1 bedroom",
    bathroom: "1 bathroom",
    sqft: "400 sqft",
    balcony: "1 Balcony",
  },

  {
    type: "2 bedroom",
    bathroom: "2 bathrooms",
    sqft: "600 sqft",
    balcony: "2 Balcony",
  },

  {
    type: "2 bedroom",
    bathroom: "1 bathrooms",
    sqft: "600 sqft",
    balcony: "2 Balcony",
  },

  {
    type: "3 bedroom",
    bathroom: "2 bathrooms",
    sqft: "900 sqft",
    balcony: "3 Balcony",
  },
];

export function UnitTypes() {
  return (
    <section id="unitTypes" className="bg-[#EFE7DB] space-y-2 p-5 md:p-10">
      <p className="text-[#B63D4D] text-center uppercase tracking-[0.3em] text-xl">
        Apartment Options for Rent
      </p>
      <p className="text-gray-600 text-center">
        Choose from spacious 1, 2, and 3-bedroom apartments designed for
        comfortable living.
      </p>

      <div className="flex flex-col lg:flex-row gap-5 md:gap-20 justify-self-center p-5">
        {unitTypes.map((item, id) => {
          return (
            <div
              key={id}
              className="p-2 bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <img src="hero.jpeg" className="w-full h-40 object-cover"></img>
              <div className="flex flex-row gap-5 px-4 mt-2">
                <BedDoubleIcon size={15} className="text-[#BFA15A]" />
                <p className="text-sm font-semibold mb-2 text-[#2D2D2D]">
                  {item.type}
                </p>
              </div>
              <div className="flex flex-row gap-5 px-4">
                <Bath
                  size={15}
                  className="text-[#BFA15A] text-sm font-medium"
                />
                <p className="text-sm font-semibold mb-2 text-[#2D2D2D]">
                  {item.bathroom}
                </p>
              </div>
              <div className="flex flex-row  gap-5 px-4 ">
                <TreesIcon size={15} className="text-[#BFA15A]" />
                <p className="text-sm font-semibold mb-2 text-[#2D2D2D]">
                  {item.balcony}
                </p>
              </div>
              <div className="flex flex-row gap-5 px-4">
                <AreaChartIcon size={15} className="text-[#BFA15A]" />
                <p className="text-sm font-semibold mb-2 text-[#2D2D2D]">
                  {item.sqft}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
