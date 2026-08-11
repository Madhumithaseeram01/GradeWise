import { useState } from "react";
import Button from "../../ui/Button";

const CGPACalculator = () => {
  const [semesters, setSemesters] = useState([
    {
      semester: "",
      sgpa: "",
      credits: "",
    },
  ]);

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (index, field, value) => {
    const updatedSemesters = [...semesters];

    updatedSemesters[index][field] = value;

    setSemesters(updatedSemesters);
    setError("");
  };

  const addSemester = () => {
    setSemesters([
      ...semesters,
      {
        semester: "",
        sgpa: "",
        credits: "",
      },
    ]);

    setError("");
  };

  const removeSemester = (index) => {
    if (semesters.length === 1) {
      return;
    }

    const updatedSemesters = semesters.filter(
      (_, semesterIndex) => semesterIndex !== index
    );

    setSemesters(updatedSemesters);
    setError("");
  };

  const calculateCGPA = () => {
    setError("");

    for (const item of semesters) {
      const sgpa = Number(item.sgpa);
      const credits = Number(item.credits);

      if (!item.semester.trim()) {
        setError("Please enter a semester name for every semester.");
        return;
      }

      if (item.sgpa === "" || sgpa < 0 || sgpa > 10) {
        setError("SGPA must be between 0 and 10 for every semester.");
        return;
      }

      if (!item.credits || credits <= 0) {
        setError("Please enter valid credits for every semester.");
        return;
      }
    }

    let totalCreditPoints = 0;
    let totalCredits = 0;

    semesters.forEach((item) => {
      const sgpa = Number(item.sgpa);
      const credits = Number(item.credits);

      totalCreditPoints += sgpa * credits;
      totalCredits += credits;
    });

    if (totalCredits === 0) {
      setError("Total credits must be greater than zero.");
      return;
    }

    const cgpa = totalCreditPoints / totalCredits;

    let performance = "";

    if (cgpa >= 9) {
      performance = "Excellent";
    } else if (cgpa >= 8) {
      performance = "Very Good";
    } else if (cgpa >= 7) {
      performance = "Good";
    } else if (cgpa >= 6) {
      performance = "Average";
    } else {
      performance = "Needs Improvement";
    }

    setResult({
      cgpa: cgpa.toFixed(2),
      totalCredits,
      performance,
    });
  };

  return (
    <div className="space-y-8">

      {/* Calculator Card */}
      <div className="bg-white rounded-3xl shadow-md p-8">

        <h2 className="text-3xl font-bold text-[#6F4E37] mb-6">
          CGPA Calculator
        </h2>

        <p className="text-gray-600 mb-8">
          Enter your semester GPA and credits to calculate your cumulative GPA.
        </p>

        {/* Semester Rows */}
        {semesters.map((item, index) => (
          <div
            key={index}
            className="grid md:grid-cols-3 gap-4 mb-6 items-center"
          >

            {/* Semester */}
            <input
              type="text"
              placeholder="Semester Name"
              value={item.semester}
              onChange={(e) =>
                handleChange(index, "semester", e.target.value)
              }
              className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />

            {/* SGPA */}
            <input
              type="number"
              min="0"
              max="10"
              step="0.01"
              placeholder="SGPA"
              value={item.sgpa}
              onChange={(e) =>
                handleChange(index, "sgpa", e.target.value)
              }
              className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />

            {/* Credits */}
            <div className="flex gap-3">

              <input
                type="number"
                min="1"
                placeholder="Credits"
                value={item.credits}
                onChange={(e) =>
                  handleChange(index, "credits", e.target.value)
                }
                className="border border-gray-300 rounded-xl p-3 flex-1 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
              />

              {/* Delete */}
              <button
                type="button"
                onClick={() => removeSemester(index)}
                disabled={semesters.length === 1}
                className={`px-4 rounded-xl font-semibold transition ${
                  semesters.length === 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-red-100 text-red-600 hover:bg-red-200"
                }`}
              >
                Delete
              </button>

            </div>

          </div>
        ))}

        {/* Error */}
        {error && (
          <p className="text-red-600 bg-red-50 rounded-xl p-4 mb-6">
            {error}
          </p>
        )}

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">

          <Button onClick={addSemester}>
            + Add Semester
          </Button>

          <Button onClick={calculateCGPA}>
            Calculate CGPA
          </Button>

        </div>

      </div>

      {/* Result */}
      {result && (
        <div className="bg-white rounded-3xl shadow-md p-8">

          <h2 className="text-3xl font-bold text-[#6F4E37] mb-8">
            📊 CGPA Result
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {/* CGPA */}
            <div className="bg-[#F3E9DC] rounded-2xl p-6">
              <p className="text-gray-500">
                Your CGPA
              </p>

              <h3 className="text-4xl font-bold text-[#6F4E37] mt-2">
                {result.cgpa}
              </h3>
            </div>

            {/* Credits */}
            <div className="bg-blue-50 rounded-2xl p-6">
              <p className="text-gray-500">
                Total Credits
              </p>

              <h3 className="text-4xl font-bold text-blue-700 mt-2">
                {result.totalCredits}
              </h3>
            </div>

            {/* Performance */}
            <div className="bg-yellow-50 rounded-2xl p-6">
              <p className="text-gray-500">
                Performance
              </p>

              <h3 className="text-2xl font-bold text-yellow-700 mt-2">
                {result.performance}
              </h3>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default CGPACalculator;