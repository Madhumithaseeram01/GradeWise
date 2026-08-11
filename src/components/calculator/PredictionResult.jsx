const PredictionResult = ({ result }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mt-10">

      <h2 className="text-3xl font-bold text-green-700">
        📈 Predicted Semester GPA
      </h2>

      <div className="mt-8 grid md:grid-cols-2 gap-6">

        <div className="bg-green-50 rounded-2xl p-6">

          <p className="text-gray-500">
            Predicted SGPA
          </p>

          <h1 className="text-5xl font-bold text-green-700 mt-3">
            {result.sgpa}
          </h1>

        </div>

        <div className="bg-[#F8F5F2] rounded-2xl p-6">

          <p className="text-gray-500">
            Grade
          </p>

          <h1 className="text-5xl font-bold text-[#6F4E37] mt-3">
            {result.grade}
          </h1>

        </div>

      </div>

      <div className="mt-8">

        <p className="text-lg font-semibold">
          Performance
        </p>

        <div className="w-full bg-gray-200 rounded-full h-4 mt-3">

          <div
            className="bg-green-600 h-4 rounded-full"
            style={{
              width: `${result.sgpa * 10}%`,
            }}
          ></div>

        </div>

      </div>

      <div className="mt-8 bg-green-50 rounded-2xl p-6">

        <h3 className="font-bold text-green-700 text-xl">
          💡 Recommendation
        </h3>

        <p className="mt-3 text-gray-700 leading-8">
          {result.message}
        </p>

      </div>

    </div>
  );
};

export default PredictionResult;