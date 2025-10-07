// HeroSection.jsx
import { useEffect, useRef, useState } from "react";
import heroImage from "../assets/Hero1.jpg"; // Replace with your image path

export default function HeroSection() {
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
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full flex items-center justify-center text-center overflow-hidden"
      style={{ backgroundColor: "#2F2D72", height: "83vh" }} // Reduced height
    >
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Hero Background"
        className="absolute w-full h-full object-cover opacity-70"
      />

      {/* Text Container */}
      <div
        className={`relative z-10 max-w-3xl p-6 rounded-lg transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
        style={{ backgroundColor: "rgba(255,255,255,0.7)" }}
      >
        <h1
          className="text-4xl md:text-6xl font-bold mb-4"
          style={{ color: "#F7BB04" }}
        >
          A House of Dreams!
        </h1>

        <p className="text-lg md:text-2xl mb-6 text-gray-800">
          Yes, it's possible, and the key lies in
        </p>

        <h2 className="text-3xl md:text-4xl font-semibold text-[#2F2D72]">
          LAP (Loan Against Property)
        </h2>
      </div>
    </section>
  );
}
