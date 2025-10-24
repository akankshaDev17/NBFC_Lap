import { useEffect, useRef, useState } from "react";
import apply_1 from "../assets/apply_1.jpg";
import apply_2 from "../assets/apply_2.jpg";
import { FaCheck } from "react-icons/fa";

const Check = () => (
  <span className="inline-flex h-5 w-5 items-center justify-center text-[#F7BB04] flex-shrink-0">
    <FaCheck size={16} />
  </span>
);

export default function Apply() {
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

  const cards = [
    {
      key: "salaried",
      title: "For Salaried Individuals",
      subtitle: "(Employed with Reputed Companies / Govt.)",
      ribbon: "Quick & hassle-free processing",
      points: [
        "Age: 25 to 60 years",
        "Minimum monthly salary ₹30,000",
        "Residential property owned (single/joint)",
        "Stable employment verification",
      ],
      image: apply_1,
    },
    {
      key: "selfemployed",
      title: "For Self-Employed / Business Owners",
      subtitle: "(Entrepreneurs, Professionals & Traders)",
      ribbon: "Flexible norms for business owners",
      points: [
        "Age: 25 to 65 years",
        "Registered business / stable income",
        "ITRs of last 2–3 years + income proofs",
        "Property in applicant/business entity’s name",
      ],
      image: apply_2,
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
          Who Can <span className="text-[#F7BB04]">Apply?</span>
        </h2>
        <p className="mt-2 text-[#1f2a44]/80 text-[15px] md:text-base">
          Clear, simple eligibility for salaried and self-employed applicants.
        </p>
        <div className="mx-auto mt-4 h-1.5 w-20 rounded-full bg-[#F7BB04]" />
      </div>

      {/* cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 justify-center">
        {cards.map((c) => (
          <article key={c.key} className="relative w-full mx-auto">
            <div
              className={[
                "group relative overflow-hidden rounded-2xl",
                "bg-white shadow-[0_10px_28px_rgba(0,0,0,0.08)]",
                "transition-all duration-500 flex flex-col w-[90%] mx-auto",
                "min-h-[580px]",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
                "hover:-translate-y-[5px] hover:shadow-[0_20px_44px_rgba(0,0,0,0.12)]",
              ].join(" ")}
            >
              {/* image */}
              <div className="relative w-full h-68 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  className="h-full w-full object-top object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>

              {/* content */}
              <div className="p-6 flex flex-col flex-1 bg-transparent">
                <h3
                  className="text-lg md:text-xl text-[#2F2D72] font-extrabold leading-snug"
                  style={headingFont}
                >
                  {c.title}
                </h3>
                <p className="text-[12.5px] md:text-[13px] text-[#1f2a44]/70 mt-2 mb-3">
                  {c.subtitle}
                </p>

                {/* ribbon */}
                <div className="rounded-lg bg-[#F7BB04]/90 px-3 py-1.5 inline-block w-fit mb-4">
                  <p
                    className="text-[11.5px] md:text-[12.5px] font-semibold tracking-wide text-[#2F2D72]"
                    style={headingFont}
                  >
                    {c.ribbon}
                  </p>
                </div>

                {/* points */}
                <ul className="space-y-3 flex-1">
                  {c.points.map((p, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-3 bg-white shadow-[0_3px_10px_rgba(0,0,0,0.06)] ring-1 ring-black/5"
                    >
                      <Check />
                      <span className="text-[13.5px] md:text-[14px] leading-6 text-[#1f2a44]">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
