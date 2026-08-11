import { useState } from "react";
import Button from "../../ui/Button";

const AIAdvisor = () => {
  const [form, setForm] = useState({
    currentCGPA: "",
    targetCGPA: "",
    latestSGPA: "",
    remainingSemesters: "",
  });

  const [advice, setAdvice] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setForm({
      ...form,
      [field]: value,
    });

    setError("");
  };

  const generateAdvice = () => {
    setError("");
    setAdvice(null);

    const currentCGPA = Number(form.currentCGPA);
    const targetCGPA = Number(form.targetCGPA);
    const latestSGPA = Number(form.latestSGPA);
    const remainingSemesters = Number(form.remainingSemesters);

    if (
      form.currentCGPA === "" ||
      form.targetCGPA === "" ||
      form.latestSGPA === "" ||
      form.remainingSemesters === ""
    ) {
      setError("Please fill in all the fields.");
      return;
    }

    if (
      currentCGPA < 0 ||
      currentCGPA > 10 ||
      targetCGPA < 0 ||
      targetCGPA > 10 ||
      latestSGPA < 0 ||
      latestSGPA > 10
    ) {
      setError("CGPA and SGPA values must be between 0 and 10.");
      return;
    }

    if (remainingSemesters <= 0) {
      setError("Remaining semesters must be at least 1.");
      return;
    }

    let status = "";
    let message = "";
    let tips = [];

    const gap = targetCGPA - currentCGPA;

    if (currentCGPA >= targetCGPA) {
      status = "Excellent Position";
      message =
        "You have already reached your target CGPA. Keep maintaining your current performance.";

      tips = [
        "Continue maintaining a consistent SGPA.",
        "Focus on difficult subjects before exams.",
        "Avoid losing marks in assignments and internals.",
      ];
    } else if (gap <= 0.5 && latestSGPA >= currentCGPA) {
      status = "You're on Track";
      message =
        "Your target is achievable with consistent performance in your remaining semesters.";

      tips = [
        "Try to maintain an SGPA above your current CGPA.",
        "Focus on subjects with higher credits.",
        "Keep your preparation consistent throughout the semester.",
      ];
    } else if (gap <= 1 && latestSGPA >= 8) {
      status = "Good Progress";
      message =
        "You have a realistic target, but you will need stronger performance in your remaining semesters.";

      tips = [
        "Aim for an SGPA of 8.5+ whenever possible.",
        "Prioritize high-credit subjects.",
        "Start exam preparation early instead of studying at the last minute.",
      ];
    } else {
      status = "Needs Improvement";
      message =
        "Your target will require a noticeable improvement in your semester performance.";

      tips = [
        "Set smaller weekly academic goals.",
        "Identify subjects where you are losing marks.",
        "Focus on improving your SGPA semester by semester.",
      ];
    }

    setAdvice({
      status,
      message,
      tips,
      gap: Math.abs(gap).toFixed(2),
    });
  };

  return (
    <div className="space-y-8">

      {/* Advisor Card */}
      <div className="bg-white rounded-3xl shadow-md p-8">

        <h2 className="text-3xl font-bold text-[#6F4E37] mb-6">
          🤖 AI Academic Advisor
        </h2>

        <p className="text-gray-600 mb-8">
          Tell us about your academic performance and get personalized
          suggestions to improve your GPA.
        </p>

        {/* Form */}
        <div className="grid md:grid-cols-2 gap-5">

          {/* Current CGPA */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Current CGPA
            </label>

            <input
              type="number"
              min="0"
              max="10"
              step="0.01"
              placeholder="e.g. 8.4"
              value={form.currentCGPA}
              onChange={(e) =>
                handleChange("currentCGPA", e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />
          </div>

          {/* Target CGPA */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Target CGPA
            </label>

            <input
              type="number"
              min="0"
              max="10"
              step="0.01"
              placeholder="e.g. 9.0"
              value={form.targetCGPA}
              onChange={(e) =>
                handleChange("targetCGPA", e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />
          </div>

          {/* Latest SGPA */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Latest SGPA
            </label>

            <input
              type="number"
              min="0"
              max="10"
              step="0.01"
              placeholder="e.g. 8.7"
              value={form.latestSGPA}
              onChange={(e) =>
                handleChange("latestSGPA", e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />
          </div>

          {/* Remaining Semesters */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Remaining Semesters
            </label>

            <input
              type="number"
              min="1"
              placeholder="e.g. 2"
              value={form.remainingSemesters}
              onChange={(e) =>
                handleChange("remainingSemesters", e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />
          </div>

        </div>

        {/* Error */}
        {error && (
          <p className="text-red-600 bg-red-50 rounded-xl p-4 mt-6">
            {error}
          </p>
        )}

        {/* Button */}
        <div className="mt-8">
          <Button onClick={generateAdvice}>
            ✨ Get My Academic Advice
          </Button>
        </div>

      </div>

      {/* Advice Result */}
      {advice && (
        <div className="bg-white rounded-3xl shadow-md p-8">

          <p className="text-sm font-semibold uppercase tracking-wider text-[#6F4E37]">
            Personalized Insight
          </p>

          <h2 className="text-3xl font-bold text-[#2E2E2E] mt-3">
            {advice.status}
          </h2>

          <p className="text-gray-600 text-lg leading-8 mt-4">
            {advice.message}
          </p>

          {/* Tips */}
          <div className="mt-8">

            <h3 className="text-xl font-bold text-[#6F4E37] mb-4">
              💡 Recommended Actions
            </h3>

            <div className="space-y-3">

              {advice.tips.map((tip, index) => (
                <div
                  key={index}
                  className="bg-[#F8F5F2] rounded-xl p-4 text-gray-700"
                >
                  ✓ {tip}
                </div>
              ))}

            </div>

          </div>

          {/* CGPA Gap */}
          <div className="mt-8 bg-[#F3E9DC] rounded-2xl p-6">

            <p className="text-gray-600">
              Distance from Target
            </p>

            <p className="text-3xl font-bold text-[#6F4E37] mt-2">
              {advice.gap}
            </p>

            <p className="text-sm text-gray-500 mt-1">
              CGPA points
            </p>

          </div>

        </div>
      )}

    </div>
  );
};

export default AIAdvisor;