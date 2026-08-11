const CallToAction = () => {
  return (
    <section className="py-16">
      <div className="bg-[#6F4E37] rounded-3xl px-8 py-20 text-center text-white">

        <p className="uppercase tracking-[0.3em] text-sm font-semibold">
          START YOUR JOURNEY
        </p>

        <h2 className="text-5xl font-bold mt-6 leading-tight">
          Ready To Achieve
          <br />
          Your Dream GPA?
        </h2>

        <p className="max-w-3xl mx-auto mt-8 text-lg leading-8 text-[#F8F5F2]">
          Whether you're planning your future CGPA or predicting your next
          semester's performance, Gradewise gives you the tools to stay ahead
          and make informed academic decisions.
        </p>

        <button
          onClick={() => (window.location.href = "/calculator")}
          className="mt-10 px-10 py-4 bg-white text-[#6F4E37] font-bold text-lg rounded-2xl shadow-lg hover:bg-[#F8F5F2] hover:scale-105 transition-all duration-300"
        >
          Explore Academic Tools →
        </button>

      </div>
    </section>
  );
};

export default CallToAction;