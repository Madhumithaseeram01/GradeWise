const stats = [
  {
    number: "10K+",
    label: "GPA Calculations",
  },
  {
    number: "99%",
    label: "Accurate Predictions",
  },
  {
    number: "6",
    label: "Academic Tools",
  },
  {
    number: "24/7",
    label: "Available Anytime",
  },
];

const StatsSection = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
  <div
    key={index}
    data-aos="zoom-in"
    data-aos-delay={index * 100}
    className="bg-white rounded-3xl shadow-md p-8 text-center hover:shadow-xl transition"
  >
              <h2 className="text-5xl font-bold text-[#6F4E37]">
                {item.number}
              </h2>

              <p className="mt-4 text-gray-600 font-medium">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default StatsSection;