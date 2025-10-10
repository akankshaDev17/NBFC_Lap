// Choose.jsx
import { useEffect, useRef, useState } from "react";
import { FaGraduationCap, FaHeartbeat, FaBusinessTime, FaHandsHelping } from "react-icons/fa";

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
  }, []);

  const cards = [
    {
      icon: <FaGraduationCap size={80} color="#2F2D72" />,
      title: "Education & Family Needs",
      text: "Use LAP for your child’s education, a wedding in the family, or other major personal milestones.",
    },
    {
      icon: <FaBusinessTime size={80} color="#2F2D72" />,
      title: "Business Expansion",
      text: "Leverage LAP to expand your business, invest in opportunities, and scale your growth efficiently.",
    },
    {
      icon: <FaHeartbeat size={80} color="#2F2D72" />,
      title: "Medical Emergencies",
      text: "Access quick funds during health emergencies without liquidating long-term assets.",
    },
    {
      icon: <FaHandsHelping size={80} color="#2F2D72" />,
      title: "Debt Consolidation",
      text: "Simplify finances by consolidating multiple debts into one manageable LAP with lower EMIs.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={`w-full py-16 px-4 md:px-16 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#2F2D72" }}>
          Why Choose <span className="text-[#F7BB04]">LAP?</span>
        </h2>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="p-6 rounded-xl transform transition-all duration-500 hover:scale-105 hover:shadow-xl border-l-[6px] border-b-[6px] transition-colors bg-white hover:bg-[#fffbea]"
            style={{
              borderColor: "#F7BB04",
            }}
          >
            <div className="flex justify-center mb-6">{card.icon}</div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: "#F7BB04" }}>
              {card.title}
            </h3>
            <p className="text-gray-800 text-base text-justify">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
