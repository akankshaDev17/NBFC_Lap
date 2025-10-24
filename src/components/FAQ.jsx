import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Can I apply for LAP on a jointly owned property?",
    answer:
      "Yes. All co-owners must be co-applicants, and their income and creditworthiness are assessed by the lender.",
  },
  {
    question: "How much loan amount can I get against my property?",
    answer:
      "Typically 50%–70% of the market value, subject to income, LTV policies, property type, and location.",
  },
  {
    question: "How long does it take for LAP approval and disbursal?",
    answer: "Usually 7–15 working days when documents are complete and verifications are timely.",
  },
  {
    question: "Who can be the co-applicant? And what is the procedure?",
    answer:
      "Spouse, parents, siblings, adult children, or co-owners. Fill a joint application, submit KYC/income docs, and complete checks.",
  },
  {
    question: "Is the property valuation done by the lender or third party?",
    answer:
      "Typically by an empaneled third-party valuer; fees are usually borne by the applicant.",
  },
  {
    question: "What if my property is already under an existing loan?",
    answer:
      "Possible via closure or lender take-over through balance transfer, subject to eligibility and documentation.",
  },
  {
    question: "Do I need to submit original property documents?",
    answer:
      "Yes. Originals are verified during legal checks and kept as collateral until closure.",
  },
  {
    question: "Can I get LAP on a rented property?",
    answer:
      "Yes, if you are the legal owner and the title is marketable; rental status must be disclosed.",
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

  return (
    <section
      ref={sectionRef}
      className={`relative w-full py-14 px-4 md:px-16 transition-all duration-1000 overflow-hidden ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ fontFamily: "Roboto, sans-serif" }}
    >
      {/* background */}
      <div className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(1200px_500px_at_12%_12%,#eef2ff_0%,#ffffff_60%)]" />
      <div className="absolute right-0 top-[10%] translate-x-[12%] -z-10 h-56 w-56 rounded-full bg-[#F7BB04]/20 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8">
       {/* Sticky intro card */}
<motion.aside
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.05 }}
  className="relative lg:sticky lg:top-20 self-start rounded-3xl px-8 py-10
             bg-gradient-to-br from-[#eef2ff] via-white to-[#fffdf6]
             ring-2 ring-[#F7BB04]/50
             shadow-[0_20px_50px_rgba(0,0,0,0.15)]
             hover:shadow-[0_28px_70px_rgba(0,0,0,0.18)]
             transition-all duration-500"
  style={{ clipPath: "polygon(0 6%, 86% 0, 100% 0, 100% 100%, 0 100%)" }}
>
  <h2
    className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#2F2D72]"
    style={{ fontFamily: "Poppins, sans-serif" }}
  >
    FAQ’s
  </h2>
  <p className="mt-4 text-base md:text-lg text-[#1f2a44]/80 leading-relaxed max-w-sm">
    Answers to the most common questions about LAP eligibility, process, and documentation.
  </p>
  <div className="mt-6 h-2 w-24 rounded-full bg-[#F7BB04]" />
</motion.aside>

        {/* FAQ list */}
        <div className="max-w-3xl mx-auto mt-[-10px] grid grid-cols-1 gap-4">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.03 }}
                className={`
                  group relative overflow-hidden cursor-pointer
                  rounded-xl px-4 py-3
                  bg-gradient-to-br ${open ? "from-[#fff7e6] to-white" : "from-[#f3f7ff] to-white"}
                  ring-1 ring-black/5
                  shadow-[0_6px_16px_rgba(0,0,0,0.06)]
                  hover:shadow-[0_10px_24px_rgba(0,0,0,0.1)]
                  transition-all duration-300
                  min-h-[48px] flex flex-col
                `}
                onClick={() => setOpenIndex(open ? null : i)}
              >
                {/* shimmer */}
                <span className="pointer-events-none absolute top-0 left-0 h-full w-[28%] -translate-x-full rotate-45 bg-white/10 blur-xl transition-transform duration-700 group-hover:translate-x-[220%]" />

                <div className="flex items-start justify-between gap-2">
                  <h3
                    className="text-sm md:text-base font-semibold text-[#2F2D72] pr-4"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                  >
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`mt-0.5 h-4 w-4 text-[#2F2D72] shrink-0 transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </div>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p
                        className="mt-2 text-sm leading-6 text-[#1f2a44]"
                        style={{ fontFamily: "Roboto, sans-serif" }}
                      >
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
