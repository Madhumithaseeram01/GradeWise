const features = [
  {
    icon: "🎯",
    title: "Dream GPA",
    description:
      "Find the GPA required in your remaining semesters to achieve your target CGPA.",
  },
  {
    icon: "📊",
    title: "Semester Predictor",
    description:
      "Estimate your semester GPA before official results are announced.",
  },
  {
    icon: "🧮",
    title: "SGPA Calculator",
    description:
      "Calculate your semester GPA accurately using grades and credits.",
  },
  {
    icon: "🏆",
    title: "CGPA Calculator",
    description:
      "Track your cumulative GPA across all completed semesters.",
  },
  {
    icon: "📅",
    title: "Semester Planner",
    description:
      "Plan future semesters and understand the GPA needed to reach your goals.",
  },
  {
    icon: "🤖",
    title: "AI Advisor",
    description:
      "Receive smart academic recommendations based on your performance.",
  },
];

const FeatureHighlights = () => {
  return (
    <section className="py-24 bg-[#F8F5F2]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-[#6F4E37] font-semibold">
            FEATURES
          </p>

          <h2 className="text-5xl font-bold mt-4 text-[#2E2E2E]">
            Everything You Need
            <span className="text-[#6F4E37]"> For Academic Success</span>
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
            Gradewise provides a collection of powerful tools designed to
            simplify GPA calculation, academic planning, and performance
            prediction.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (
           <div
  key={index}
  data-aos="fade-up"
  data-aos-delay={index * 100}
              className="bg-white rounded-3xl shadow-md p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >

              <div className="text-5xl">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold text-[#6F4E37] mt-6">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-5 leading-8">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default FeatureHighlights;