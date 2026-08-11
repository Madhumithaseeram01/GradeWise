import { useState } from "react";
import Button from "../../ui/Button";

const gradeMap = {
  O: 10,
  "A+": 9,
  A: 8,
  "B+": 7,
  B: 6,
  C: 5,
  F: 0,
};

const gradeOptions = ["O", "A+", "A", "B+", "B", "C", "F"];

const SGPACalculator = () => {
  const [subjects, setSubjects] = useState([
    {
      subject: "",
      grade: "O",
      credits: "",
    },
  ]);

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (index, field, value) => {
    const updatedSubjects = [...subjects];

    updatedSubjects[index][field] = value;

    setSubjects(updatedSubjects);

    setError("");
  };

  const addSubject = () => {
    setSubjects([
      ...subjects,
      {
        subject: "",
        grade: "O",
        credits: "",
      },
    ]);

    setError("");
  };

  const removeSubject = (index) => {
    if (subjects.length === 1) {
      return;
    }

    const updatedSubjects = subjects.filter(
      (_, subjectIndex) => subjectIndex !== index
    );

    setSubjects(updatedSubjects);
    setError("");
  };

  const calculateSGPA = () => {
    setError("");

    for (const item of subjects) {
      if (!item.subject.trim()) {
        setError("Please enter a subject name for every subject.");
        return;
      }

      if (!item.credits || Number(item.credits) <= 0) {
        setError("Please enter valid credits for every subject.");
        return;
      }
    }

    let totalCreditPoints = 0;
    let totalCredits = 0;

    subjects.forEach((item) => {
      const gradePoint = gradeMap[item.grade];
      const credits = Number(item.credits);

      totalCreditPoints += gradePoint * credits;
      totalCredits += credits;
    });

    if (totalCredits === 0) {
      setError("Total credits must be greater than zero.");
      return;
    }

    const sgpa = totalCreditPoints / totalCredits;

    let performance = "";

    if (sgpa >= 9) {
      performance = "Excellent";
    } else if (sgpa >= 8) {
      performance = "Very Good";
    } else if (sgpa >= 7) {
      performance = "Good";
    } else if (sgpa >= 6) {
      performance = "Average";
    } else {
      performance = "Needs Improvement";
    }

    setResult({
      sgpa: sgpa.toFixed(2),
      totalCredits,
      performance,
    });
  };

  return (
    <div className="space-y-8">

      {/* Calculator Card */}
      <div className="bg-white rounded-3xl shadow-md p-8">

        <h2 className="text-3xl font-bold text-[#6F4E37] mb-6">
          SGPA Calculator
        </h2>

        <p className="text-gray-600 mb-8">
          Enter your grades and subject credits to calculate your Semester GPA.
        </p>

        {/* Subjects */}
        {subjects.map((item, index) => (
          <div
            key={index}
            className="grid md:grid-cols-4 gap-4 mb-6 items-center"
          >

            {/* Subject */}
            <input
              type="text"
              placeholder="Subject Name"
              value={item.subject}
              onChange={(e) =>
                handleChange(index, "subject", e.target.value)
              }
              className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />

            {/* Grade */}
            <select
              value={item.grade}
              onChange={(e) =>
                handleChange(index, "grade", e.target.value)
              }
              className="border border-gray-300 rounded-xl p-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            >
              {gradeOptions.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>

            {/* Credits */}
            <input
              type="number"
              min="1"
              placeholder="Credits"
              value={item.credits}
              onChange={(e) =>
                handleChange(index, "credits", e.target.value)
              }
              className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />

            {/* Delete */}
            <button
              type="button"
              onClick={() => removeSubject(index)}
              disabled={subjects.length === 1}
              className={`rounded-xl px-4 py-3 font-semibold transition ${
                subjects.length === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-red-100 text-red-600 hover:bg-red-200"
              }`}
            >
              Delete
            </button>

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

          <Button onClick={addSubject}>
            + Add Subject
          </Button>

          <Button onClick={calculateSGPA}>
            Calculate SGPA
          </Button>

        </div>

      </div>

      {/* Result */}
      {result && (
        <div className="bg-white rounded-3xl shadow-md p-8">

          <h2 className="text-3xl font-bold text-[#6F4E37] mb-8">
            📊 SGPA Result
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {/* SGPA */}
            <div className="bg-[#F3E9DC] rounded-2xl p-6">
              <p className="text-gray-500">
                Your SGPA
              </p>

              <h3 className="text-4xl font-bold text-[#6F4E37] mt-2">
                {result.sgpa}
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

export default SGPACalculator;