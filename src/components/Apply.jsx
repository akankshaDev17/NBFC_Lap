// Apply.jsx
import { useEffect, useRef, useState } from "react";
import { FaUserTie, FaBriefcase, FaCheckCircle } from "react-icons/fa";

export default function Apply() {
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
      icon: <FaUserTie size={50} color="#2F2D72" />,
      title: "For Salaried Individuals",
      points: [
        "Age: 25 to 60 years",
        "Employment: Must be employed with a reputed private company, MNC, or government organization",
        "Income: Minimum monthly salary of ₹30,000",
        "Property Ownership: Residential property should be owned individually or jointly",
      ],
    },
    {
      icon: <FaBriefcase size={50} color="#2F2D72" />,
      title: "For Self-Employed / Business Owners",
      points: [
        "Age: 25 to 65 years",
        "Business Status: Must own a registered business or be self-employed with a stable income history",
        "Documentation: ITRs for last 2-3 years, proof of business, supporting income documents",
        "Property Ownership: Property must be in the applicant's name or in the name of the business entity",
      ],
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
          Who Can <span className="text-[#F7BB04]">Apply?</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {cards.map((card, index) => (
          <div
            key={index}
            className="p-6 rounded-xl border-l-[6px] border-b-[6px] transform transition-all duration-500 hover:scale-105 hover:shadow-xl 
                       transition-colors bg-white hover:bg-[#fffbea]"
            style={{ borderColor: "#F7BB04" }}
          >
            {/* Icon + Heading in one row */}
            <div className="flex items-center gap-4 mb-4">
              {card.icon}
              <h3 className="text-2xl font-semibold text-[#2F2D72]">{card.title}</h3>
            </div>

            {/* Points */}
            <ul className="space-y-2 text-gray-800">
              {card.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <FaCheckCircle size={18} color="green" className="mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
