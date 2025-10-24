// HeroSection.jsx
import { useEffect, useRef, useState } from "react";
import heroImage from "../assets/Hero1.jpg";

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
      style={{ backgroundColor: "#2F2D72", height: "65vh", fontFamily: "Roboto, sans-serif" }} // body font
    >
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Hero Background"
        className="absolute w-full h-full object-cover"
      />

      {/* Dark overlay to ensure contrast */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Text Container (transparent) */}
      <div
        className={`relative z-10 max-w-3xl p-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h1
          className="text-4xl md:text-6xl font-bold mb-4"
          style={{
            fontFamily: "Poppins, sans-serif", // heading font
            color: "#F9FAFB",
            textShadow: "0 1px 2px rgba(0,0,0,0.6), 0 2px 6px rgba(0,0,0,0.35)",
          }}
        >
          A House of Dreams!
        </h1>

        <p
          className="text-lg md:text-2xl mb-6"
          style={{
            color: "#E5E7EB",
            textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            fontFamily: "Roboto, sans-serif", // body font
          }}
        >
          Yes, it's possible, and the key lies in
        </p>

        <h2
          className="text-3xl md:text-4xl font-semibold"
          style={{
            fontFamily: "Poppins, sans-serif", // heading font
            color: "#F9FAFB",
            textShadow: "0 1px 2px rgba(0,0,0,0.6), 0 2px 6px rgba(0,0,0,0.35)",
          }}
        >
          <span style={{ color: "#F7BB04" }}>Loan Against Property</span>
        </h2>
      </div>
    </section>
  );
}
