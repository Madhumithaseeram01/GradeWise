const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseClasses =
  "px-8 py-4 rounded-2xl font-semibold transition duration-300 text-lg";

  const variants = {
    primary:
      "bg-[#6F4E37] text-white hover:bg-[#5B3D2E]",

    outline:
      "border-2 border-[#6F4E37] text-[#6F4E37] hover:bg-[#6F4E37] hover:text-white",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;