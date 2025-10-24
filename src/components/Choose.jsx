import { useEffect, useRef, useState } from "react";
import {
  FaGraduationCap,
  FaHeartbeat,
  FaBusinessTime,
  FaHandsHelping,
} from "react-icons/fa";

export default function Choose() {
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
    return () => observer.disconnect();
  }, []);

  const headingFont = { fontFamily: "Poppins, sans-serif" };
  const bodyFont = { fontFamily: "Roboto, sans-serif" };

  const cards = [
    {
      icon: <FaGraduationCap size={65} color="#2F2D72" />,
      title: "Education & Family Needs",
      text: "Use the  Loan for the child’s education, a family wedding, or important major personal milestones & aspirations.",
    },
    {
      icon: <FaBusinessTime size={65} color="#2F2D72" />,
      title: "Business Expansion",
      text: "Leverage LAP for expanding business operations, invest wisely in opportunities, and scale growth efficiently.",
    },
    {
      icon: <FaHeartbeat size={65} color="#2F2D72" />,
      title: "Medical Emergencies",
      text: "Access quick funds during medical health emergencies without liquidating long-term assets.",
    },
    {
      icon: <FaHandsHelping size={65} color="#2F2D72" />,
      title: "Debt Consolidation",
      text:"Combine your multiple  debts into one manageable  LAP with potential lower monthly EMIs.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-16 px-4 md:px-10 lg:px-14 transition-all duration-1000 overflow-hidden"
      style={bodyFont}
    >
      {/* background gradient & yellow glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(1000px_420px_at_10%_12%,#eef2ff_0%,#ffffff_60%)]" />
      <div className="absolute right-0 top-[20%] translate-x-[12%] -z-10 h-48 w-48 rounded-full bg-[#F7BB04]/25 blur-3xl pointer-events-none" />

      {/* header */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2
          className="text-3xl md:text-4xl font-extrabold text-[#2F2D72] tracking-tight"
          style={headingFont}
        >
          Why Choose <span className="text-[#F7BB04]">LAP?</span>
        </h2>
        <div className="mx-auto mt-4 h-1.5 w-20 rounded-full bg-[#F7BB04]" />
      </div>

      {/* card grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {cards.map((card, index) => (
          <article key={index} className="relative h-full">
            {/* yellow glow halo */}
            <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-[#F7BB04]/15 via-transparent to-transparent blur-2xl" />

            <div
              className={[
                "group relative overflow-hidden rounded-2xl ring-1 ring-black/5",
                "bg-gradient-to-br from-white to-white",
                "shadow-[0_6px_18px_rgba(0,0,0,0.08)]",
                "transition-all duration-500",
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3",
                "hover:-translate-y-[5px] hover:shadow-[0_14px_28px_rgba(0,0,0,0.12)]",
                "h-full flex flex-col px-6 py-5 min-h-[280px]",
              ].join(" ")}
            >
              {/* hover shine effect */}
              <span className="pointer-events-none absolute top-0 left-0 h-full w-[34%] -translate-x-full rotate-45 bg-white/10 blur-xl transition-transform duration-700 group-hover:translate-x-[220%]" />

              {/* icon */}
              <div className="flex justify-center mt-4">
                <div className="rounded-2xl bg-[#f7d367] backdrop-blur-[1px] p-3 shadow-sm">
                  {card.icon}
                </div>
              </div>

              {/* text content */}
              <div className="px-4 pt-4 pb-4 flex flex-col flex-grow">
                <h3
                  className="text-2xl md:text-2xl text-[#2F2D72] font-extrabold mb-3 leading-snug text-center"
                  style={headingFont}
                >
                  {card.title}
                </h3>
                <p className="text-[#1f2a44]/90 text-[16px] md:text-[17px] leading-7 text-justify flex-grow">
                  {card.text}
                </p>

                {/* yellow underline */}
                <span className="mt-3 block h-1 w-0 bg-[#F7BB04] rounded-full transition-all duration-500 group-hover:w-16 mx-auto" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
