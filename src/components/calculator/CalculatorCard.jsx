import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const CalculatorCard = ({
  icon,
  title,
  description,
  color,
  onClick,
  comingSoon = false,
}) => {

  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="700"
      data-aos-once="true"
      onClick={!comingSoon ? onClick : undefined}
      className={`group relative overflow-hidden rounded-3xl border transition-all duration-300
      ${
        comingSoon
          ? "bg-gray-100 border-gray-200 opacity-80 cursor-not-allowed"
          : "bg-white border-[#E8D9C8] hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
      }`}
    >

      {/* Top Accent */}
      <div
        className="h-2 w-full"
        style={{ backgroundColor: color }}
      />

      {/* Coming Soon Badge */}
      {comingSoon && (
        <div className="absolute top-5 right-5 bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
          Coming Soon
        </div>
      )}

      <div className="p-8">

        {/* Icon */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: color }}
        >
          {icon}
        </div>

        {/* Title */}
        <h3 className="mt-7 text-2xl font-bold text-[#4B2E2B]">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-4 text-gray-600 leading-7 min-h-[85px]">
          {description}
        </p>

        {/* Button */}
        {!comingSoon ? (
          <div className="mt-8 flex items-center justify-between">

            <span className="text-[#6F4E37] font-semibold">
              Open Tool
            </span>

            <div className="w-10 h-10 rounded-full bg-[#F3E9DC] flex items-center justify-center group-hover:bg-[#6F4E37] group-hover:text-white transition-all">
              →
            </div>

          </div>
        ) : (
          <div className="mt-8 text-gray-400 font-medium">
            Available Soon
          </div>
        )}

      </div>
    </div>
  );
};

export default CalculatorCard;