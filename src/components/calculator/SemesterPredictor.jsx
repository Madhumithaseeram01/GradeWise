import { useState } from "react";
import Button from "../ui/Button";
import PredictionResult from "./PredictionResult";
import EvaluationPattern from "./EvaluationPattern";

const SemesterPredictor = () => {
  const [subjects, setSubjects] = useState([
    {
      subject: "",
      internal: "",
      external: "",
      credits: "",
    },
  ]);

  const [result, setResult] = useState(null);

  // Evaluation Pattern States
  const [pattern, setPattern] = useState("25-75");
  const [customInternal, setCustomInternal] = useState("");
  const [customExternal, setCustomExternal] = useState("");

  const addSubject = () => {
    setSubjects([
      ...subjects,
      {
        subject: "",
        internal: "",
        external: "",
        credits: "",
      },
    ]);
  };

  const handleChange = (index, field, value) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[index][field] = value;
    setSubjects(updatedSubjects);
  };

  const predictGPA = () => {
    let totalCreditPoints = 0;
    let totalCredits = 0;

    for (const item of subjects) {
      if (
        item.subject.trim() === "" ||
        item.internal === "" ||
        item.external === "" ||
        item.credits === ""
      ) {
        alert("Please fill all subject details.");
        return;
      }

      const internal = Number(item.internal);
      const external = Number(item.external);
      const credits = Number(item.credits);

      const totalMarks = internal + external;

      let gradePoint = 0;

      if (totalMarks >= 90) gradePoint = 10;
      else if (totalMarks >= 80) gradePoint = 9;
      else if (totalMarks >= 70) gradePoint = 8;
      else if (totalMarks >= 60) gradePoint = 7;
      else if (totalMarks >= 50) gradePoint = 6;
      else if (totalMarks >= 40) gradePoint = 5;
      else gradePoint = 0;

      totalCreditPoints += gradePoint * credits;
      totalCredits += credits;
    }

    if (totalCredits === 0) return;

    const sgpa = totalCreditPoints / totalCredits;

    let grade = "";
    let message = "";

    if (sgpa >= 9) {
      grade = "A+";
      message =
        "Outstanding performance! You're on track for an excellent semester.";
    } else if (sgpa >= 8) {
      grade = "A";
      message = "Great work! Keep maintaining your consistency.";
    } else if (sgpa >= 7) {
      grade = "B+";
      message = "Good performance. Keep pushing for an even higher SGPA.";
    } else if (sgpa >= 6) {
      grade = "B";
      message = "You're passing comfortably, but there's room for improvement.";
    } else {
      grade = "C";
      message = "Focus on your weaker subjects and improve your internals.";
    }

    setResult({
      sgpa: sgpa.toFixed(2),
      grade,
      message,
    });
  };

  return (
    <div className="space-y-8">

      <EvaluationPattern
        pattern={pattern}
        setPattern={setPattern}
        customInternal={customInternal}
        setCustomInternal={setCustomInternal}
        customExternal={customExternal}
        setCustomExternal={setCustomExternal}
      />

      <div className="bg-white rounded-3xl shadow-md p-8">

        <h2 className="text-3xl font-bold text-green-700 mb-6">
          Semester GPA Predictor
        </h2>

        <p className="text-gray-600 mb-8">
          Enter your expected marks to estimate your semester GPA.
        </p>

        {subjects.map((item, index) => (
          <div
            key={index}
            className="grid md:grid-cols-4 gap-4 mb-6"
          >
            <input
              type="text"
              placeholder="Subject Name"
              value={item.subject}
              onChange={(e) =>
                handleChange(index, "subject", e.target.value)
              }
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              placeholder="Internal Marks"
              value={item.internal}
              onChange={(e) =>
                handleChange(index, "internal", e.target.value)
              }
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              placeholder="External Marks"
              value={item.external}
              onChange={(e) =>
                handleChange(index, "external", e.target.value)
              }
              className="border rounded-xl p-3"
            />

            <input
              type="number"
              placeholder="Credits"
              value={item.credits}
              onChange={(e) =>
                handleChange(index, "credits", e.target.value)
              }
              className="border rounded-xl p-3"
            />
          </div>
        ))}

        <div className="flex gap-4 mt-8">
          <Button onClick={addSubject}>
            + Add Subject
          </Button>

          <Button onClick={predictGPA}>
            Predict GPA
          </Button>
        </div>

      </div>

      {result && <PredictionResult result={result} />}

    </div>
  );
};

export default SemesterPredictor;