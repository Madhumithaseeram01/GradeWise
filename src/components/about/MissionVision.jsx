const MissionVision = () => {
  return (
    <section className="py-20">

      <div className="text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#6F4E37]">
          OUR PURPOSE
        </p>

        <h2 className="text-4xl font-bold text-[#2E2E2E] mt-4">
          Mission &
          <span className="text-[#6F4E37]"> Vision</span>
        </h2>

      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-16">

        {/* Mission */}

        <div className="bg-white rounded-3xl shadow-md p-10 hover:shadow-xl transition duration-300">

          <div className="w-16 h-16 rounded-2xl bg-[#F3E9DC] flex items-center justify-center text-3xl">
            🎯
          </div>

          <h3 className="text-3xl font-bold text-[#6F4E37] mt-8">
            Our Mission
          </h3>

          <p className="mt-6 text-gray-600 leading-8">
            To simplify academic planning by providing intuitive tools
            that help students calculate, predict, and achieve their
            academic goals with confidence.
          </p>

        </div>

        {/* Vision */}

        <div className="bg-white rounded-3xl shadow-md p-10 hover:shadow-xl transition duration-300">

          <div className="w-16 h-16 rounded-2xl bg-[#F3E9DC] flex items-center justify-center text-3xl">
            🚀
          </div>

          <h3 className="text-3xl font-bold text-[#6F4E37] mt-8">
            Our Vision
          </h3>

          <p className="mt-6 text-gray-600 leading-8">
            To become every student's trusted academic companion by
            offering smart planning tools that make educational
            success easier, clearer, and more achievable.
          </p>

        </div>

      </div>

    </section>
  );
};

export default MissionVision;