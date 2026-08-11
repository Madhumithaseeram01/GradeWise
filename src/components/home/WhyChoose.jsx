import {
  BarChart3,
  Target,
  Zap,
  BookOpen,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";

const features = [
  {
    icon: BarChart3,
    title: "Predict GPA",
    description:
      "Estimate your future CGPA before your semester results are announced.",
  },
  {
    icon: Target,
    title: "Set Goals",
    description:
      "Know exactly what GPA you need to achieve your academic target.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description:
      "Get accurate calculations instantly with an easy-to-use interface.",
  },
  {
    icon: BookOpen,
    title: "Semester Planning",
    description:
      "Plan every semester wisely to stay on track for graduation goals.",
  },
];

const WhyChoose = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <SectionHeading
        badge="WHY GRADEWISE?"
        title="Why Choose"
        highlight="Gradewise?"
        description="Everything you need to plan your academic journey in one place."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-md p-8 hover:shadow-xl transition duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F3E9DC] flex items-center justify-center">
                <Icon className="text-[#6F4E37]" size={28} />
              </div>

              <h3 className="text-xl font-semibold mt-6">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>

    </section>
  );
};

export default WhyChoose;