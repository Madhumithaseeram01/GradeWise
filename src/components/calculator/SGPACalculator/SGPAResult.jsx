import { useState } from "react";
import Button from "../../ui/Button";

const gradeOptions = ["O", "A+", "A", "B+", "B", "C", "F"];

const SGPACalculator = () => {
  const [subjects, setSubjects] = useState([
    {
      subject: "",
      grade: "O",
      credits: "",
    },
  ]);

  const handleChange = (index, field, value) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[index][field] = value;
    setSubjects(updatedSubjects);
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
  };

  return (
    <div className="space-y-8">

      <div className="bg-white rounded-3xl shadow-md p-8">

        <h2 className="text-3xl font-bold text-blue-700 mb-6">
          SGPA Calculator
        </h2>

        <p className="text-gray-600 mb-8">
          Enter your grades and subject credits to calculate your Semester GPA.
        </p>

        {subjects.map((item, index) => (
          <div
            key={index}
            className="grid md:grid-cols-3 gap-4 mb-6"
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

            <select
              value={item.grade}
              onChange={(e) =>
                handleChange(index, "grade", e.target.value)
              }
              className="border rounded-xl p-3"
            >
              {gradeOptions.map((grade) => (
                <option key={grade}>{grade}</option>
              ))}
            </select>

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

        <div className="mt-8">
          <Button onClick={addSubject}>
            + Add Subject
          </Button>
        </div>

      </div>

    </div>
  );
};

export default SGPACalculator;