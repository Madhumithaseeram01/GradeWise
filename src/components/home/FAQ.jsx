const faqs = [
  {
    question: "Is Gradewise free to use?",
    answer:
      "Yes! Gradewise is completely free and designed to help students plan their academic journey.",
  },
  {
    question: "Can I use Gradewise for any university?",
    answer:
      "Yes. You can customize the marking scheme, making Gradewise suitable for different colleges and universities.",
  },
  {
    question: "Are my calculations saved?",
    answer:
      "Currently, calculations are not stored. Future updates will allow users to save their academic history.",
  },
  {
    question: "How accurate are the GPA predictions?",
    answer:
      "Predictions are based on the information you enter and follow standard GPA calculation methods.",
  },
];

const FAQ = () => {
  return (
    <section className="py-24">

      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-[#6F4E37] font-semibold">
            FAQ
          </p>

          <h2 className="text-5xl font-bold mt-4 text-[#2E2E2E]">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600 mt-6 text-lg">
            Everything you need to know about Gradewise.
          </p>

        </div>

        <div className="space-y-6">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-8"
            >
              <h3 className="text-xl font-bold text-[#6F4E37]">
                {faq.question}
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                {faq.answer}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default FAQ;