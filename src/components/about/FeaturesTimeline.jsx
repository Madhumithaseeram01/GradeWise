const features = [
  {
    title: "Dream GPA Calculator",
    description:
      "Know the GPA required in your remaining semesters to reach your target CGPA.",
  },
  {
    title: "Semester GPA Predictor",
    description:
      "Predict your semester GPA before official results using expected marks.",
  },
  {
    title: "Performance Analysis",
    description:
      "Understand how your academic performance impacts your overall GPA.",
  },
  {
    title: "Academic Planning",
    description:
      "Plan smarter and make informed academic decisions throughout your degree.",
  },
];

const FeaturesTimeline = () => {
  return (
    <section className="py-20">

      <div className="text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#6F4E37]">
          FEATURES
        </p>

        <h2 className="text-4xl font-bold mt-4 text-[#2E2E2E]">
          Everything You Need
          <span className="text-[#6F4E37]"> In One Platform</span>
        </h2>

      </div>

      <div className="max-w-4xl mx-auto mt-16">

        {features.map((feature, index) => (
          <div
            key={index}
            className="flex gap-6 mb-12"
          >
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-[#6F4E37] text-white flex items-center justify-center font-bold">
                {index + 1}
              </div>

              {index !== features.length - 1 && (
                <div className="w-1 h-24 bg-[#E8D9C8] mt-2"></div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-md p-6 flex-1">

              <h3 className="text-2xl font-bold text-[#6F4E37]">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                {feature.description}
              </p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default FeaturesTimeline;