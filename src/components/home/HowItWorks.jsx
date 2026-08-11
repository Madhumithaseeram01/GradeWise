const steps = [
  {
    number: "01",
    title: "Enter Your Details",
    description:
      "Provide your CGPA, marks, credits, or academic information depending on the tool you choose.",
  },
  {
    number: "02",
    title: "Instant Calculation",
    description:
      "Gradewise processes your inputs instantly using accurate GPA calculation formulas.",
  },
  {
    number: "03",
    title: "View Insights",
    description:
      "Receive detailed GPA predictions, performance analysis, and academic recommendations.",
  },
  {
    number: "04",
    title: "Plan Ahead",
    description:
      "Use the results to improve your next semester and confidently achieve your target CGPA.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-[#6F4E37] font-semibold">
            SIMPLE PROCESS
          </p>

          <h2 className="text-5xl font-bold text-[#2E2E2E] mt-4">
            How Gradewise Works
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Achieving your academic goals has never been easier.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {steps.map((step) => (
            <div
  key={step.number}
  data-aos="fade-up"
  data-aos-delay={Number(step.number) * 100}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl transition"
            >
              <div className="w-14 h-14 rounded-full bg-[#F3E9DC] flex items-center justify-center text-[#6F4E37] font-bold text-xl">
                {step.number}
              </div>

              <h3 className="text-2xl font-bold mt-6 text-[#2E2E2E]">
                {step.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {step.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;