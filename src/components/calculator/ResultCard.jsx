const ResultCard = ({ result }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">

      <h2 className="text-3xl font-bold text-[#6F4E37] mb-8">
        📊 GPA Analysis
      </h2>

      {/* Top Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-[#F8F5F2] rounded-2xl p-6">
          <p className="text-gray-500">Required GPA</p>

          <h3 className="text-4xl font-bold text-[#6F4E37] mt-2">
            {result.requiredGPA}
          </h3>
        </div>

        <div className="bg-[#F8F5F2] rounded-2xl p-6">
          <p className="text-gray-500">Remaining Credits</p>

          <h3 className="text-4xl font-bold text-[#6F4E37] mt-2">
            {result.remainingCredits}
          </h3>
        </div>

        <div className="bg-[#F8F5F2] rounded-2xl p-6">
          <p className="text-gray-500">Remaining Semesters</p>

          <h3 className="text-4xl font-bold text-[#6F4E37] mt-2">
            {result.remainingSemesters}
          </h3>
        </div>

      </div>

      {/* Status */}

      <div className="mt-8">
        <div
          className={`rounded-2xl p-5 text-white font-semibold text-lg ${
            result.status === "Achievable"
              ? "bg-green-600"
              : "bg-red-600"
          }`}
        >
          🎯 {result.status}
        </div>
      </div>

      {/* Difficulty */}

      <div className="mt-6">
        <div className="bg-[#F3E9DC] rounded-2xl p-5">
          <p className="text-gray-500">Difficulty</p>

          <h3 className="text-2xl font-bold text-[#6F4E37] mt-2">
            {result.difficulty}
          </h3>
        </div>
      </div>

      {/* Recommendation */}

      <div className="mt-6 bg-[#FFF8F2] rounded-2xl p-6 border border-[#E8D9C8]">
        <h3 className="text-xl font-semibold text-[#6F4E37] mb-3">
          💡 Recommendation
        </h3>

        <p className="text-gray-700 leading-8">
          {result.recommendation}
        </p>
      </div>

    </div>
  );
};

export default ResultCard;