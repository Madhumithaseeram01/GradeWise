import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center">

        <span className="inline-block bg-[#F3E9DC] text-[#6F4E37] px-4 py-2 rounded-full font-medium">
          ☕ Academic Planning Made Simple
        </span>

        <h1 className="mt-8 text-6xl font-bold leading-tight">
          Achieve Your
          <span className="text-[#6F4E37]"> Dream GPA </span>
          with Confidence.
        </h1>

        <p className="mt-6 text-gray-600 text-lg max-w-3xl mx-auto">
          Predict your CGPA, plan your semesters, and know exactly
          what grades you need to reach your academic goals.
        </p>

        <div className="mt-10 flex justify-center gap-5">

          <Link
            to="/calculator"
            className="bg-[#6F4E37] text-white px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300"
          >
            Start Calculating
          </Link>

          <Link
            to="/about"
            className="border-2 border-[#6F4E37] text-[#6F4E37] px-8 py-4 rounded-2xl font-semibold hover:bg-[#6F4E37] hover:text-white transition duration-300"
          >
            Learn More
          </Link>

        </div>

      </div>
    </section>
  );
};

export default Hero;