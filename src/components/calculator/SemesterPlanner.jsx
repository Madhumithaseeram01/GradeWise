const SemesterPlanner = () => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">

      <h2 className="text-3xl font-bold text-[#6F4E37] mb-8">
        📅 Semester Planner
      </h2>

      <div className="space-y-5">

        {[1, 2, 3, 4].map((semester) => (
          <div
            key={semester}
            className="flex items-center justify-between bg-[#F8F5F2] rounded-2xl p-5"
          >
            <span className="font-semibold">
              Semester {semester}
            </span>

            <input
              type="number"
              placeholder="Expected GPA"
              className="border rounded-xl px-4 py-2 w-40 outline-none focus:ring-2 focus:ring-[#6F4E37]"
            />
          </div>
        ))}

      </div>

    </div>
  );
};

export default SemesterPlanner;