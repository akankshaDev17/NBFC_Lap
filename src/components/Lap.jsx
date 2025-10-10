// LAP.jsx
import { useEffect, useRef, useState } from "react";
import lapMp4 from "../assets/lap1.mp4";

export default function LAP() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh * 0.7 && rect.bottom > 0) {
      setIsVisible(true);
    } else {
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setIsVisible(true);
            io.disconnect();
          }
        },
        { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
      );
      io.observe(el);
      return () => io.disconnect();
    }
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-16 px-4 md:px-16">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-3xl md:text-4xl font-bold text-center mb-10 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ color: "#2F2D72" }}
        >
          What is <span className="text-[#F7BB04]">LAP?</span>
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Left Section with hover scale + yellow left & bottom border */}
          <div
            className={`md:w-1/2 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="relative group">
              <div
                className="relative rounded-xl bg-white border-l-[6px] border-b-[6px] px-5 py-5 sm:px-6 sm:py-6 
                           hover:scale-105 transition-all duration-500"
                style={{ borderColor: "#F7BB04" }}
              >
                <p className="text-base sm:text-lg text-[#2F2D72] text-justify">
                  Loan Against Property (LAP) is a type of secured loan where an
                  immovable asset is pledged as collateral to avail funds from a
                  financial institution, typically with longer tenures and lower
                  EMIs than unsecured loans. With LAP, funding can be used for
                  business expansion, education, or other large expenses while
                  retaining ownership of the property, subject to lender terms
                  and valuation.
                </p>
              </div>

              {/* Overlay for hover lighter background */}
              <style jsx>{`
                .group:hover div {
                  background-color: #fffbea; /* light shade of #F7BB04 */
                }
              `}</style>
            </div>
          </div>

          {/* Video */}
          <div
            className={`md:w-1/2 flex justify-center transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <video
              className="w-full max-w-md rounded-lg shadow-lg transition-transform duration-500 hover:scale-105 hover:shadow-2xl"
              src={lapMp4}
              autoPlay
              loop
              muted
              playsInline
              controls={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
