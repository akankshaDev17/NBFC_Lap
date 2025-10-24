import { useEffect, useRef, useState } from "react";
import loan_1 from "../assets/loan_1.jpg";
import loan_2 from "../assets/loan_2.jpg";
import loan_3 from "../assets/loan_3.jpg";
import { FaCheck } from "react-icons/fa";

const Check = () => (
  <span className="inline-flex h-5 w-5 items-center justify-center text-[#F7BB04] flex-shrink-0">
    <FaCheck size={16} /> {/* You can increase size if you want it thicker */}
  </span>
);

export default function LoanSchemes() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setIsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const headingFont = { fontFamily: "Poppins, sans-serif" };
  const bodyFont = { fontFamily: "Roboto, sans-serif" };

  const baseTint = "from-white to-white"; // unified surface; ribbons add brand color
  const imageHeight = "h-44"; // shorter image band for reduced height
  const cardPaddingX = "px-5";
  const cardPaddingTop = "pt-4";

  const schemes = [
    {
      key: "samriddhi",
      title: "SAMRIDDHI LOAN",
      subtitle: "(For Self‑Employed Professionals)",
      ribbon: "EMPOWERING DOCTORS, CA's, ARCHITECTS & CONSULTANTS",
      points: [
        "Higher loan eligibility based on income potential",
        "Minimal documentation & quick sanction",
        "Balance transfer options available",
      ],
      image: loan_1,
    },
    {
      key: "safal",
      title: "SAFAL LOAN",
      subtitle: "(For Self‑Employed Non‑Professionals)",
      ribbon: "SUPPORTING TRADERS, SHOP OWNERS & ENTREPRENEURS",
      points: [
        "Higher LTV & business‑flexible norms",
        "Easy balance transfer & quick approvals",
        "Ideal for business expansion or working capital",
      ],
      image: loan_2,
    },
    {
      key: "srijan",
      title: "SRIJAN LOAN",
      subtitle: "(Builder Loans)",
      ribbon: "FOR BUILDERS AND DEVELOPERS ON RERA‑APPROVED PROJECTS",
      points: [
        "Structured repayment aligned with project cashflows",
        "High‑value funding with quick disbursal timelines",
        "Dedicated relationship team for seamless servicing",
      ],
      image: loan_3,
    },
    {
      key: "sahara",
      title: "SAHARA LOAN",
      subtitle: "(For Salaried Class)",
      ribbon:
        "FOR SALARIED PROFESSIONALS LOOKING TO FULFIL LIFE'S MILESTONES",
      points: [
        "Flexible EMIs for salaried individuals",
        "Quick approvals & simple documentation",
        "Ideal for education, marriage, or personal aspirations",
      ],
      image: loan_1,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 px-4 md:px-10 lg:px-14 transition-all duration-1000 overflow-hidden"
      style={bodyFont}
    >
      {/* background */}
      <div className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(1000px_420px_at_10%_12%,#eef2ff_0%,#ffffff_60%)]" />
      <div className="absolute right-0 top-[18%] translate-x-[12%] -z-10 h-56 w-56 rounded-full bg-[#F7BB04]/20 blur-3xl pointer-events-none" />

      {/* header */}
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2
          className="text-3xl md:text-4xl font-extrabold text-[#2F2D72] tracking-tight"
          style={headingFont}
        >
          Loan <span className="text-[#F7BB04]">Schemes</span>
        </h2>
        <p className="mt-2 text-[#1f2a44]/80 text-[15px] md:text-base">
          Pick the plan tailored to your profession and cash‑flow.
        </p>
        <div className="mx-auto mt-4 h-1.5 w-20 rounded-full bg-[#F7BB04]" />
      </div>

      {/* wider grid, equal UI */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {schemes.map((s) => (
          <article key={s.key} className="relative">
            {/* halo */}
            <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-[#F7BB04]/12 via-transparent to-transparent blur-2xl" />
            <div
              className={[
                "group relative overflow-hidden rounded-2xl ring-1 ring-black/5",
                "bg-gradient-to-br", baseTint,
                "shadow-[0_10px_28px_rgba(0,0,0,0.08)]",
                "transition-all duration-500",
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3",
                "hover:-translate-y-[5px] hover:shadow-[0_20px_44px_rgba(0,0,0,0.12)]",
                // fixed minimum height for uniformity but overall shorter
                "min-h-[420px] flex flex-col",
              ].join(" ")}
            >
              {/* shine */}
              <span className="pointer-events-none absolute top-0 left-0 h-full w-[34%] -translate-x-full rotate-45 bg-white/10 blur-xl transition-transform duration-700 group-hover:translate-x-[220%]" />

              {/* compact image band */}
              <div className={`relative ${imageHeight} w-full overflow-hidden`}>
                <img
                  src={s.image}
                  alt={s.title}
                  className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>

              {/* compact content */}
              <div className={`${cardPaddingX} ${cardPaddingTop}`}>
                <h3
                  className="text-lg md:text-xl text-[#2F2D72] font-extrabold leading-tight"
                  style={headingFont}
                >
                  {s.title}
                </h3>
                <p className="text-[12px] md:text-[12.5px] text-[#1f2a44]/70">
                  {s.subtitle}
                </p>

                {/* slim ribbon */}
                <div className="mt-2 rounded-lg bg-[#F7BB04] px-2.5 py-1.5">
                  <p
                    className="text-[11.5px] md:text-[12px] font-semibold tracking-wide text-[#2F2D72] leading-snug"
                    style={headingFont}
                  >
                    {s.ribbon}
                  </p>
                </div>

                {/* tighter bullets */}
                <ul className="mt-3 space-y-2">
                  {s.points.map((p, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-2.5 bg-white/75 backdrop-blur-[1px] shadow-[0_3px_10px_rgba(0,0,0,0.06)] ring-1 ring-black/5"
                    >
                      <Check />
                      <span className="text-[13.5px] md:text-[14px] leading-6 text-[#1f2a44]">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* bottom spacer */}
                <div className="h-3" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
