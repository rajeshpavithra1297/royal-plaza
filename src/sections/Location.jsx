import {
  Building2,
  HospitalIcon,
  MoveIcon,
  School,
  Shield,
} from "lucide-react";

export function Location() {
  return (
    <section id="location" className="p-5 md:p-10 bg-[#FFFFF]">
      <h2 className="text-xl text-[#B63D4D] uppercase tracking-[0.3em] text-center ">
        Nearby Landmarks
      </h2>

      <div className="grid lg:grid-cols-[40%_60%] gap-10 mt-4">
        <div className="flex flex-col">
          <p className="text-gray-600">
            Royal Plaza is centrally located with easy access to key
            institutions and services in Pathanamthitta.
          </p>

          <div className=" mt-5 space-y-4">
            <div className="grid grid-cols-[10%_40%_50%] ">
              <HospitalIcon size={20} className="text-[#BFA15A]" />
              <p className="font-semibold"> Muthoot Hospital</p>
              <span className="text-sm text-gray-500">
                Approx. 100 m (1 min walk)
              </span>
            </div>

            <div className="grid grid-cols-[10%_40%_50%]">
              <School size={20} className="text-[#BFA15A]" />
              <p className="font-semibold">Amrutha School</p>
              <span className="text-sm text-gray-500">
                Approx. 300 m (2 min walk)
              </span>
            </div>

            <div className="grid grid-cols-[10%_40%_50%]">
              <School size={20} className="text-[#BFA15A]" />
              <p className="font-semibold">Seventhday School</p>
              <span className="text-sm text-gray-500">
                Approx. 1.4 km (3 min ride)
              </span>
            </div>

            <div className="grid grid-cols-[10%_40%_50%]">
              <Shield size={20} className="text-[#BFA15A]" />
              <p className="font-semibold">Police Station</p>
              <span className="text-sm text-gray-500">
                Approx. 1.7 km (6 min ride)
              </span>
            </div>

            <div className="grid grid-cols-[10%_40%_50%]">
              <Building2 size={20} className="text-[#BFA15A]" />
              <p className="font-semibold">Ring Road PTA</p>
              <span className="text-sm text-gray-500">
                Approx. 850 m (3 min ride)
              </span>
            </div>

            <div className="grid grid-cols-[10%_40%_50%]">
              <MoveIcon size={20} className="text-[#BFA15A]" />
              <p className="font-semibold">Aban Centre</p>
              <span className="text-sm text-gray-500">
                Approx. 700 m (2 min ride)
              </span>
            </div>
          </div>
        </div>

        <div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3937.81413204946!2d76.79086!3d9.2608977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06150058178bf3%3A0xd73f43c148e1627e!2sChackizhethu%20Royal%20Plaza!5e0!3m2!1sen!2sin!4v1782800339780!5m2!1sen!2sin"
            className="w-full h-full"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
