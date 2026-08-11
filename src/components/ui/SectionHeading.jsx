const SectionHeading = ({
  badge,
  title,
  highlight,
  description,
}) => {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16">

      {badge && (
        <span className="inline-block bg-[#F3E9DC] text-[#6F4E37] px-4 py-2 rounded-full text-sm font-semibold tracking-wide">
          {badge}
        </span>
      )}

      <h2 className="mt-5 text-4xl md:text-5xl font-bold leading-tight text-[#2E2E2E]">
        {title}
        {highlight && (
          <span className="text-[#6F4E37]"> {highlight}</span>
        )}
      </h2>

      {description && (
        <p className="mt-5 text-gray-600 text-lg leading-8">
          {description}
        </p>
      )}

    </div>
  );
};

export default SectionHeading;