// About.jsx
import { useEffect, useRef, useState } from "react";
import aboutImg from "../assets/about1.jpg"; // replace with actual path

export default function About() {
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
      className={`w-full py-16 px-4 md:px-16 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Card */}
        <div
          className="md:w-1/2 p-6 rounded-xl border-l-[6px] border-b-[6px] transform transition-all duration-500 hover:scale-105 hover:shadow-xl  transition-colors bg-white hover:bg-[#fffbea]"
          style={{
            borderColor: "#F7BB04",
           
          }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#2F2D72" }}>
            About <span className="text-[#F7BB04]">Us </span>
          </h2>
          <p className="text-[#2F2D72] text-base text-justify">
            Paul Merchants Finance, a proud subsidiary of the legacy-rich Paul Merchants Ltd., brings you an empowering financial solution Loan Against Property (LAP) to help you turn your dreams into reality.
            With a solid foundation built over 34 years, Paul Merchants Ltd. has earned the trust of millions through its diverse portfolio in Forex, Travel, and other customer-centric services. Throughout its journey, the brand has consistently delivered solutions that enable progress, growth, and expansion for individuals and businesses alike.
            This initiative isn't just about loans, it's about possibilities. It's about using the strength of your home or commercial space to step closer to your aspirations. With Paul Merchants Finance, your property becomes a powerful asset, and your trusted financial partner walks with you every step of the way.
          </p>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center p-4 rounded-xl transform transition-all duration-500 hover:scale-105 hover:shadow-xl">
          <img
            src={aboutImg}
            alt="About Paul Merchants Finance"
            className="w-full max-w-md rounded-xl shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
