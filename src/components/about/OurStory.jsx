const OurStory = () => {
  return (
    <section className="py-20">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}

        <div>

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#6F4E37]">
            OUR STORY
          </p>

          <h2 className="text-4xl font-bold text-[#2E2E2E] mt-4">
            Why We Built
            <span className="text-[#6F4E37]"> Gradewise</span>
          </h2>

          <p className="text-gray-600 leading-8 mt-8">
            Every semester, students spend hours trying to calculate
            their GPA, understand grading systems, and figure out
            what they need to achieve their academic goals.
          </p>

          <p className="text-gray-600 leading-8 mt-6">
            Existing GPA calculators often provide only numbers,
            without helping students understand what those numbers
            actually mean or how to improve them.
          </p>

          <p className="text-gray-600 leading-8 mt-6">
            Gradewise was created to simplify academic planning by
            combining GPA calculators, performance prediction,
            and personalized academic insights into one easy-to-use platform.
          </p>

        </div>

        {/* Right Side */}

        <div className="bg-[#F8F5F2] rounded-3xl p-10 shadow-md">

          <h3 className="text-2xl font-bold text-[#6F4E37]">
            Our Goal
          </h3>

          <p className="mt-6 text-gray-600 leading-8">
            We believe every student deserves access to simple,
            reliable, and intelligent academic planning tools.
          </p>

          <div className="mt-8 space-y-5">

            <div className="flex items-center gap-3">
              <span className="text-2xl">🎯</span>
              <p>Plan your dream CGPA with confidence.</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">📈</span>
              <p>Predict semester performance before results.</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">💡</span>
              <p>Make smarter academic decisions.</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default OurStory;