// FAQ.jsx
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Can I apply for LAP on a jointly owned property?",
    answer:
      "Yes, you can apply for LAP on a jointly owned property. However, all co-owners must be co-applicants. Their income and creditworthiness are also assessed by the lender.",
  },
  {
    question: "How much loan amount can I get against my property?",
    answer:
      "It depends on property market value, your income, repayment capacity, and property type/location. Typically, lenders give 50%-70% of the market value.",
  },
  {
    question: "How long does it take for LAP approval and disbursal?",
    answer:
      "The LAP process usually takes 7–15 working days if all documents are in order.",
  },
  {
    question: "Who can be the co-applicant? And what is the procedure?",
    answer:
      "Spouse, parents, siblings, adult children, or co-owners of the property (mandatory for joint ownership). Procedure: Fill joint form, submit documents, undergo checks.",
  },
  {
    question: "Is the property valuation done by the lender or thirdparty?",
    answer:
      "Valuation is usually done by a third-party agency appointed by the lender. Borrower pays the valuation fee.",
  },
  {
    question: "What if my property is already under an existing loan?",
    answer:
      "You can still apply. Either close the existing loan or the new lender may take it over via balance transfer.",
  },
  {
    question: "Do I need to submit original property documents?",
    answer:
      "Yes, original property documents are required for verification, legal checks, and are kept as collateral until full repayment.",
  },
  {
    question: "Can I get LAP on a rented property?",
    answer:
      "Yes, if you’re the legal owner and the property is freehold/marketable. Rental status must be disclosed, and lenders may assess cautiously.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const leftFAQs = faqs.slice(0, 4);
  const rightFAQs = faqs.slice(4, 8);

  return (
    <section
      ref={sectionRef}
      className={`w-full py-16 px-4 md:px-16 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2F2D72]">FAQ's</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Left Column */}
        <div className="space-y-6">
          {leftFAQs.map((faq, index) => (
            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className="p-6 rounded-xl border-l-[6px] border-b-[6px] cursor-pointer 
                         transform transition-all duration-500 hover:scale-105 hover:shadow-xl 
                         transition-colors bg-white hover:bg-[#fffbea]"
              style={{ borderColor: "#F7BB04" }}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-[#2F2D72]">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-gray-700 transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3 text-gray-800 text-sm leading-relaxed"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {rightFAQs.map((faq, index) => (
            <div
              key={index + 4}
              onClick={() => toggleFAQ(index + 4)}
              className="p-6 rounded-xl border-l-[6px] border-b-[6px] cursor-pointer 
                         transform transition-all duration-500 hover:scale-105 hover:shadow-xl 
                         transition-colors bg-white hover:bg-[#fffbea]"
              style={{ borderColor: "#F7BB04" }}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-[#2F2D72]">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-gray-700 transform transition-transform duration-300 ${
                    openIndex === index + 4 ? "rotate-180" : ""
                  }`}
                />
              </div>
              <AnimatePresence>
                {openIndex === index + 4 && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3 text-gray-800 text-sm leading-relaxed"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
