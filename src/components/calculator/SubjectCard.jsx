const SubjectCard = ({ subject }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md p-8 mt-8">

      <h3 className="text-2xl font-bold text-[#6F4E37] mb-6">
        Subject {subject.id}
      </h3>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block mb-2 font-medium">
            Subject Name
          </label>

          <input
            type="text"
            placeholder="Data Structures"
            className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#6F4E37]"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Credits
          </label>

          <input
            type="number"
            placeholder="4"
            className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#6F4E37]"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Internal Marks (30)
          </label>

          <input
            type="number"
            placeholder="28"
            className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#6F4E37]"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            External Marks (70)
          </label>

          <input
            type="number"
            placeholder="61"
            className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#6F4E37]"
          />
        </div>

      </div>

    </div>
  );
};

export default SubjectCard;