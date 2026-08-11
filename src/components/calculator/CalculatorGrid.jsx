import { useState } from "react";

import CalculatorCard from "./CalculatorCard";
import CalculatorForm from "./CalculatorForm";
import SemesterPredictor from "./SemesterPredictor";
import SGPACalculator from "./SGPACalculator/SGPACalculator";
import CGPACalculator from "./CGPACalculator/CGPACalculator";
import AIAdvisor from "./AIAdvisor/AIAdvisor";
import CalculatorPageLayout from "./CalculatorPageLayout";

const calculators = [
  {
    icon: "🎯",
    title: "Dream GPA",
    description:
      "Calculate the GPA required to reach your dream CGPA.",
    color: "#F3E9DC",
  },
  {
    icon: "📊",
    title: "Predict Semester GPA",
    description:
      "Estimate your GPA before results are announced.",
    color: "#E8F5E9",
  },
  {
    icon: "🧮",
    title: "SGPA Calculator",
    description:
      "Calculate your semester GPA using grades and credits.",
    color: "#E3F2FD",
  },
  {
    icon: "🏅",
    title: "CGPA Calculator",
    description:
      "Calculate your cumulative GPA across semesters.",
    color: "#FFF3E0",
  },
  {
    icon: "🤖",
    title: "AI Advisor",
    description:
      "Receive personalized academic insights and tips.",
    color: "#EDE7F6",
  },
];

const CalculatorGrid = () => {
  const [selectedTool, setSelectedTool] = useState(null);

  // =====================================================
  // DREAM GPA
  // =====================================================

  if (selectedTool === "dream") {
    return (
      <CalculatorPageLayout
        onBack={() => setSelectedTool(null)}
        category="GPA TOOL"
        title="Dream"
        highlightedTitle="GPA Calculator"
        description="Find the GPA you need in your remaining semesters to reach your target CGPA."
        accentColor="#6F4E37"
        backColor="#F3E9DC"
        backHoverColor="#E8D9C8"
      >
        <CalculatorForm />
      </CalculatorPageLayout>
    );
  }

  // =====================================================
  // SEMESTER GPA PREDICTOR
  // =====================================================

  if (selectedTool === "predict") {
    return (
      <CalculatorPageLayout
        onBack={() => setSelectedTool(null)}
        category="GPA TOOL"
        title="Semester"
        highlightedTitle="GPA Predictor"
        description="Predict your semester GPA before results are announced by entering your marks and credits."
        accentColor="#2E7D32"
        backColor="#E8F5E9"
        backHoverColor="#C8E6C9"
      >
        <SemesterPredictor />
      </CalculatorPageLayout>
    );
  }

  // =====================================================
  // SGPA CALCULATOR
  // =====================================================

  if (selectedTool === "sgpa") {
    return (
      <CalculatorPageLayout
        onBack={() => setSelectedTool(null)}
        category="GPA TOOL"
        title="SGPA"
        highlightedTitle="Calculator"
        description="Calculate your semester GPA using your subject grades and credits."
        accentColor="#6F4E37"
        backColor="#F3E9DC"
        backHoverColor="#E8D9C8"
      >
        <SGPACalculator />
      </CalculatorPageLayout>
    );
  }

  // =====================================================
  // CGPA CALCULATOR
  // =====================================================

  if (selectedTool === "cgpa") {
    return (
      <CalculatorPageLayout
        onBack={() => setSelectedTool(null)}
        category="GPA TOOL"
        title="CGPA"
        highlightedTitle="Calculator"
        description="Calculate your cumulative GPA using your semester GPAs and credits."
        accentColor="#6F4E37"
        backColor="#FFF3E0"
        backHoverColor="#FFE0B2"
      >
        <CGPACalculator />
      </CalculatorPageLayout>
    );
  }

  // =====================================================
  // AI ADVISOR
  // =====================================================

  if (selectedTool === "ai") {
    return (
      <CalculatorPageLayout
        onBack={() => setSelectedTool(null)}
        category="ACADEMIC ASSISTANT"
        title="AI"
        highlightedTitle="Advisor"
        description="Get personalized academic insights, recommendations, and tips based on your performance."
        accentColor="#6F4E37"
        backColor="#EDE7F6"
        backHoverColor="#D1C4E9"
      >
        <AIAdvisor />
      </CalculatorPageLayout>
    );
  }

  // =====================================================
  // ACADEMIC TOOLS HOME
  // =====================================================

  return (
    <section className="w-full bg-[#FCFAF7] min-h-screen">

      <div className="max-w-5xl mx-auto px-6 py-16">

        {/* =========================
            PAGE HEADER
        ========================= */}

        <div className="text-center mb-14">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
            Academic Tools
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-[#2E2E2E] mt-4 leading-tight">
            Everything You Need
            <span className="text-[#6F4E37]">
              {" "}In One Place
            </span>
          </h1>

          <p className="text-gray-600 mt-5 text-base md:text-lg max-w-2xl mx-auto leading-8">
            Choose a tool to calculate, predict, and plan your academic journey.
          </p>

        </div>

        {/* =========================
            TOOL LIST
        ========================= */}

        <div className="w-full space-y-5">

          {calculators.map((tool, index) => (
            <CalculatorCard
              key={index}
              {...tool}
              onClick={() => {

                if (tool.title === "Dream GPA") {
                  setSelectedTool("dream");
                }

                if (tool.title === "Predict Semester GPA") {
                  setSelectedTool("predict");
                }

                if (tool.title === "SGPA Calculator") {
                  setSelectedTool("sgpa");
                }

                if (tool.title === "CGPA Calculator") {
                  setSelectedTool("cgpa");
                }

                if (tool.title === "AI Advisor") {
                  setSelectedTool("ai");
                }

              }}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default CalculatorGrid;