// LAP.jsx
import { useEffect, useRef, useState } from "react";
import lapMp4 from "../assets/lap1.mp4"; // actual MP4

export default function LAP() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // If already in view on mount, reveal immediately
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh * 0.7 && rect.bottom > 0) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -10% 0px", // trigger a bit earlier
        threshold: 0.2,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`w-full py-16 px-4 md:px-16 transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ background: "linear-gradient(to bottom, #F7BB04, #ffffff)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
        {/* Left Text */}
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#2F2D72" }}>
            What is LAP?
          </h2>
          <p className="text-lg md:text-xl text-[#2F2D72] text-justify">
            Loan Against Property (LAP) is a type of secured loan where an immovable asset is pledged as collateral to avail funds from a financial institution, typically with longer tenures and lower EMIs than unsecured loans.
          </p>
        </div>

        {/* Right Video (replace <img> with <video>) */}
        <div className="md:w-1/2 flex justify-center">
          <video
            className="w-full max-w-md rounded-lg"
            src={lapMp4}
            autoPlay
            loop
            muted
            playsInline
            controls={false}
          />
        </div>
      </div>
    </section>
  );
}
