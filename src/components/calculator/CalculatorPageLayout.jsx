const CalculatorPageLayout = ({
  onBack,
  category = "GPA TOOL",
  title,
  highlightedTitle,
  description,
  children,
  backColor = "#F3E9DC",
  backHoverColor = "#E8D9C8",
  accentColor = "#6F4E37",
}) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {/* =========================
          BACK BUTTON
      ========================= */}

      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all"
        style={{
          backgroundColor: backColor,
          color: accentColor,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = backHoverColor;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = backColor;
        }}
      >
        ← Back to Academic Tools
      </button>

      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="mt-12 mb-12">

        <p
          className="text-sm font-semibold uppercase tracking-widest"
          style={{ color: accentColor }}
        >
          {category}
        </p>

        <h1 className="text-5xl font-bold text-[#2E2E2E] mt-4 leading-tight">
          {title}{" "}
          {highlightedTitle && (
            <span style={{ color: accentColor }}>
              {highlightedTitle}
            </span>
          )}
        </h1>

        <p className="text-gray-600 mt-5 text-lg max-w-3xl leading-8">
          {description}
        </p>

      </div>

      {/* =========================
          CALCULATOR CONTENT
      ========================= */}

      <div className="space-y-8">
        {children}
      </div>

    </div>
  );
};

export default CalculatorPageLayout;