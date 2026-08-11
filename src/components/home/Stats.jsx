import {
  Calculator,
  GraduationCap,
  Clock,
  Trophy,
} from "lucide-react";

const stats = [
  {
    icon: Calculator,
    number: "100%",
    label: "Accurate Calculations",
  },
  {
    icon: GraduationCap,
    number: "10+",
    label: "Supported GPA Scenarios",
  },
  {
    icon: Clock,
    number: "<1s",
    label: "Calculation Time",
  },
  {
    icon: Trophy,
    number: "∞",
    label: "What-If Simulations",
  },
];

const Stats = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md p-8 text-center hover:-translate-y-2 transition duration-300"
            >
              <div className="flex justify-center">
                <div className="bg-[#F3E9DC] p-4 rounded-2xl">
                  <Icon
                    className="text-[#6F4E37]"
                    size={30}
                  />
                </div>
              </div>

              <h3 className="text-4xl font-bold mt-6 text-[#6F4E37]">
                {item.number}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Stats;