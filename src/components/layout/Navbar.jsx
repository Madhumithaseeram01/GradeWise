import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <h1 className="text-3xl font-bold text-[#6F4E37]">
          Gradewise
        </h1>

        <div className="flex gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/calculator">Calculator</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>

        <button className="bg-[#6F4E37] text-white px-5 py-2 rounded-xl hover:bg-[#5B3D2E] transition">
          Get Started
        </button>

      </div>
    </nav>
  );
};

export default Navbar;