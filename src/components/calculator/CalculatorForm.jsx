import { useState } from "react";
import Button from "../ui/Button";
import ResultCard from "./ResultCard";

const CalculatorForm = () => {
  const [formData, setFormData] = useState({
    currentCGPA: "",
    completedSemesters: "",
    completedCredits: "",
    targetCGPA: "",
    totalSemesters: "",
    totalCredits: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    calculateRequiredGPA();
  };

  const calculateRequiredGPA = () => {
    const currentCGPA = Number(formData.currentCGPA);
    const completedCredits = Number(formData.completedCredits);
    const targetCGPA = Number(formData.targetCGPA);
    const totalCredits = Number(formData.totalCredits);

    const earnedPoints = currentCGPA * completedCredits;
    const requiredTotalPoints = targetCGPA * totalCredits;

    const remainingCredits = totalCredits - completedCredits;

    const remainingSemesters =
      Number(formData.totalSemesters) -
      Number(formData.completedSemesters);

    if (remainingCredits <= 0) {
      alert("Total Credits must be greater than Completed Credits.");
      return;
    }

    const remainingPoints = requiredTotalPoints - earnedPoints;
    const requiredGPA = remainingPoints / remainingCredits;

    let difficulty = "";

    if (requiredGPA <= 8) {
      difficulty = "Easy";
    } else if (requiredGPA <= 9) {
      difficulty = "Moderate";
    } else if (requiredGPA <= 9.5) {
      difficulty = "Hard";
    } else if (requiredGPA <= 10) {
      difficulty = "Very Hard";
    } else {
      difficulty = "Impossible";
    }

    let recommendation = "";

    switch (difficulty) {
      case "Easy":
        recommendation =
          "You're in a comfortable position. Stay consistent and maintain your performance.";
        break;

      case "Moderate":
        recommendation =
          "Focus on scoring well in your upcoming subjects to comfortably reach your target.";
        break;

      case "Hard":
        recommendation =
          "Your goal is achievable, but you'll need consistently high grades in the remaining credits.";
        break;

      case "Very Hard":
        recommendation =
          "This target is ambitious. Prioritize high-credit subjects and avoid losing marks in internal assessments.";
        break;

      default:
        recommendation =
          "Your target requires a GPA greater than 10, which isn't possible. Consider lowering your target CGPA.";
    }

    setResult({
      requiredGPA: requiredGPA.toFixed(2),
      remainingCredits,
      remainingSemesters,
      status: requiredGPA <= 10 ? "Achievable" : "Not Achievable",
      difficulty,
      recommendation,
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto">

      {/* =====================================================
          CURRENT PERFORMANCE
      ===================================================== */}

      <div className="bg-white rounded-3xl shadow-md p-8 md:p-10 mb-7">

        <h2 className="text-2xl md:text-3xl font-bold text-[#6F4E37] mb-8">
          Current Performance
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Current CGPA */}
          <div className="w-full">

            <label className="block text-sm md:text-base font-semibold text-[#2E2E2E] mb-3">
              Current CGPA
            </label>

            <input
              type="number"
              name="currentCGPA"
              value={formData.currentCGPA}
              onChange={handleChange}
              step="0.01"
              min="0"
              max="10"
              placeholder="8.25"
              className="
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-800
                text-base
                outline-none
                transition
                focus:border-[#6F4E37]
                focus:ring-2
                focus:ring-[#6F4E37]/20
              "
            />

          </div>

          {/* Completed Semesters */}
          <div className="w-full">

            <label className="block text-sm md:text-base font-semibold text-[#2E2E2E] mb-3">
              Completed Semesters
            </label>

            <input
              type="number"
              name="completedSemesters"
              value={formData.completedSemesters}
              onChange={handleChange}
              min="0"
              placeholder="4"
              className="
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-800
                text-base
                outline-none
                transition
                focus:border-[#6F4E37]
                focus:ring-2
                focus:ring-[#6F4E37]/20
              "
            />

          </div>

          {/* Completed Credits */}
          <div className="w-full">

            <label className="block text-sm md:text-base font-semibold text-[#2E2E2E] mb-3">
              Completed Credits
            </label>

            <input
              type="number"
              name="completedCredits"
              value={formData.completedCredits}
              onChange={handleChange}
              min="0"
              placeholder="96"
              className="
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-800
                text-base
                outline-none
                transition
                focus:border-[#6F4E37]
                focus:ring-2
                focus:ring-[#6F4E37]/20
              "
            />

          </div>

        </div>

      </div>

      {/* =====================================================
          TARGET GOAL
      ===================================================== */}

      <div className="bg-white rounded-3xl shadow-md p-8 md:p-10">

        <h2 className="text-2xl md:text-3xl font-bold text-[#6F4E37] mb-8">
          Target Goal
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Target CGPA */}
          <div className="w-full">

            <label className="block text-sm md:text-base font-semibold text-[#2E2E2E] mb-3">
              Target CGPA
            </label>

            <input
              type="number"
              name="targetCGPA"
              value={formData.targetCGPA}
              onChange={handleChange}
              step="0.01"
              min="0"
              max="10"
              placeholder="9.00"
              className="
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-800
                text-base
                outline-none
                transition
                focus:border-[#6F4E37]
                focus:ring-2
                focus:ring-[#6F4E37]/20
              "
            />

          </div>

          {/* Total Semesters */}
          <div className="w-full">

            <label className="block text-sm md:text-base font-semibold text-[#2E2E2E] mb-3">
              Total Semesters
            </label>

            <input
              type="number"
              name="totalSemesters"
              value={formData.totalSemesters}
              onChange={handleChange}
              min="1"
              placeholder="8"
              className="
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-800
                text-base
                outline-none
                transition
                focus:border-[#6F4E37]
                focus:ring-2
                focus:ring-[#6F4E37]/20
              "
            />

          </div>

          {/* Total Credits */}
          <div className="w-full">

            <label className="block text-sm md:text-base font-semibold text-[#2E2E2E] mb-3">
              Total Credits
            </label>

            <input
              type="number"
              name="totalCredits"
              value={formData.totalCredits}
              onChange={handleChange}
              min="1"
              placeholder="192"
              className="
                w-full
                h-14
                px-4
                rounded-xl
                border
                border-gray-300
                bg-white
                text-gray-800
                text-base
                outline-none
                transition
                focus:border-[#6F4E37]
                focus:ring-2
                focus:ring-[#6F4E37]/20
              "
            />

          </div>

        </div>

        {/* =================================================
            CALCULATE BUTTON
        ================================================= */}

        <div className="flex justify-center mt-9">

          <Button onClick={handleSubmit}>
            Calculate GPA
          </Button>

        </div>

      </div>

      {/* =====================================================
          RESULT
      ===================================================== */}

      {result && (
        <div className="mt-7">
          <ResultCard result={result} />
        </div>
      )}

    </div>
  );
};

export default CalculatorForm;