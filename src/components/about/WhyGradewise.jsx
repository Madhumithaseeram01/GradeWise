const features = [
  {
    icon: "🎯",
    title: "Goal-Oriented Planning",
    description:
      "Set your target CGPA and discover exactly what you need to achieve it.",
  },
  {
    icon: "📊",
    title: "Smart GPA Prediction",
    description:
      "Estimate your semester GPA before official results are announced.",
  },
  {
    icon: "⚡",
    title: "Simple & Fast",
    description:
      "Clean interface with instant calculations and an easy-to-use experience.",
  },
  {
    icon: "📚",
    title: "Academic Companion",
    description:
      "More than a calculator—Gradewise helps students make better academic decisions.",
  },
];

const WhyChoose = () => {
  return (
    <section className="py-20">

      <div className="text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#6F4E37]">
          WHY CHOOSE US
        </p>

        <h2 className="text-4xl font-bold text-[#2E2E2E] mt-4">
          Why Students Love
          <span className="text-[#6F4E37]"> Gradewise</span>
        </h2>

        <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-8">
          Gradewise combines powerful academic planning tools with a
          clean and intuitive interface, making it easier for students
          to understand, predict, and improve their academic performance.
        </p>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl transition duration-300"
          >

            <div className="w-16 h-16 rounded-2xl bg-[#F3E9DC] flex items-center justify-center text-3xl">
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold text-[#6F4E37] mt-6">
              {item.title}
            </h3>

            <p className="text-gray-600 mt-5 leading-7">
              {item.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default WhyChoose;