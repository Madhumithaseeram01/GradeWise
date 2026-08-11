const EvaluationPattern = ({
  pattern,
  setPattern,
  customInternal,
  setCustomInternal,
  customExternal,
  setCustomExternal,
}) => {
  return (
    <div className="bg-white rounded-3xl shadow-md p-8 mb-8">

      <h2 className="text-2xl font-bold text-[#6F4E37] mb-6">
        Evaluation Pattern
      </h2>

      <select
        value={pattern}
        onChange={(e) => setPattern(e.target.value)}
        className="w-full border rounded-xl p-3"
      >
        <option value="25-75">25 + 75</option>
        <option value="30-70">30 + 70</option>
        <option value="40-60">40 + 60</option>
        <option value="50-50">50 + 50</option>
        <option value="custom">Custom</option>
      </select>

      {pattern === "custom" && (
        <div className="grid md:grid-cols-2 gap-4 mt-6">

          <input
            type="number"
            placeholder="Maximum Internal Marks"
            value={customInternal}
            onChange={(e) => setCustomInternal(e.target.value)}
            className="border rounded-xl p-3"
          />

          <input
            type="number"
            placeholder="Maximum External Marks"
            value={customExternal}
            onChange={(e) => setCustomExternal(e.target.value)}
            className="border rounded-xl p-3"
          />

        </div>
      )}
    </div>
  );
};

export default EvaluationPattern;