// ChooseUs.jsx (fonts added)
import { useEffect, useRef, useState } from "react";
import { FaRegClipboard, FaMoneyBillWave , FaTags, FaChartLine} from "react-icons/fa";
import chooseImg from "../assets/ch_2.png"; 

export default function ChooseUs() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    let active = true;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!active) return;
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.2 }
    );
    obs.observe(node);
    return () => {
      active = false;
      obs.disconnect();
    };
  }, []);

  const iconProps = { size: 28, color: "#F7BB04" }; 

  const cards = [
    {
      title: "Simplified Process",
      text: "We eliminate unnecessary paperwork, making it easy and hassle-free to avail LAP.",
      bg: "from-[#eef2ff] to-white",
      icon: < FaRegClipboard {...iconProps} />,
    },
    {
      title: "Competitive Rates",
      text: "Enjoy interest rates ranging from just 11% to 13%, keeping repayments affordable.",
      bg: "from-[#fff7e6] to-white",
      icon: <FaTags {...iconProps} />,
    },
    {
      title: "Flexible Loan Amounts",
      text: "Get loans starting from ₹30 lakhs up to ₹5 crores to meet varied needs.",
      bg: "from-[#f3f7ff] to-white",
      icon: < FaMoneyBillWave {...iconProps} />,
    },
    {
      title: "High Loan to Value",
      text: "Leverage up to 75% of your property’s market value without losing ownership.",
      bg: "from-[#fffaf0] to-white",
      icon: <FaChartLine {...iconProps} />,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={`
        relative w-full py-16 md:py-20 overflow-hidden transition-all duration-1000
        ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      `}
      style={{ fontFamily: 'Roboto, sans-serif' }} // Body text
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_500px_at_10%_10%,#eef2ff_0%,#ffffff_60%)]" />
      <div className="absolute right-[-8%] top-[15%] -z-10 h-56 w-56 rounded-full bg-[#F7BB04]/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 md:px-16">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className={`
            md:w-1/2 w-full flex justify-center transition-all duration-700 mt-14
            ${inView ? "opacity-100 translate-y-0 delay-150" : "opacity-0 translate-y-6"}
          `}>
            <div className="relative">
              <img
                src={chooseImg}
                alt="Why Choose Us"
                className="w-full h-75 max-w-md rounded-2xl shadow-2xl  transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_60px_rgba(0,0,0,0.12)]" />
              {/* <div className="absolute -top-3 -left-3 bg-[#F7BB04] text-[#2F2D72] text-xs font-semibold px-2 py-1 rounded-md shadow">
                LAP
              </div> */}
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            <h2
              className={`
                text-3xl md:text-4xl font-bold text-[#2F2D72] transition-all duration-700
                ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}
              `}
              style={{ fontFamily: 'Poppins, sans-serif' }} // Heading font
            >
              Why Choose <span className="text-[#F7BB04]">Us?</span>
            </h2>
            <div className="h-1 w-16 bg-[#F7BB04] rounded-full mt-3 mb-6" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {cards.map((card, idx) => (
                <div
                  key={idx}
                  className={`
                    group relative overflow-hidden rounded-2xl px-5 py-5 min-h-[150px]
                    bg-gradient-to-br ${card.bg} shadow-[0_8px_22px_rgba(0,0,0,0.08)] ring-1 ring-black/5
                    transition-all duration-500
                    ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                    hover:-translate-y-[3px] hover:shadow-[0_16px_32px_rgba(0,0,0,0.12)]
                  `}
                >
                  <span className="pointer-events-none absolute -top-1/2 -left-1/2 h-[200%] w-[60%] rotate-45 bg-white/10 blur-xl transition-transform duration-700 group-hover:translate-x-[140%]" />
                  <div className="flex items-start gap-3 mb-2">
                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-white/70 backdrop-blur-[1px] shadow-sm">
                      {card.icon}
                    </div>
                    <h3 className="text-base md:text-lg font-semibold text-[#2F2D72] leading-snug" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[#1f2a44]/80 text-[14.5px] leading-6">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>

            <span className="mt-6 inline-block h-1 w-24 rounded-full bg-[#F7BB04] animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
