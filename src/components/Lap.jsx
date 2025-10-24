// LAP.jsx (fonts added)
import { useEffect, useRef, useState } from "react";
import lapMp4 from "../assets/lap1.mp4";
import { FaCheck } from "react-icons/fa";


export default function LAP() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [playing, setPlaying] = useState(true);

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
    <section ref={sectionRef} className="relative w-full py-20 px-4 md:px-16 overflow-hidden" style={{ fontFamily: 'Roboto, sans-serif' }}>
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_500px_at_10%_10%,#eef2ff_0%,#ffffff_60%)]" />

      {/* Decorative blobs (kept inside bounds) */}
      <div className="pointer-events-none absolute -z-10 right-0 top-[12%] translate-x-[8%] h-56 w-56 rounded-full bg-[#F7BB04]/20 blur-3xl" />
      <div className="pointer-events-none absolute -z-10 left-[4%] bottom-[8%] h-64 w-64 rounded-full bg-[#2F2D72]/10 blur-3xl" />

      <div className="max-w-6xl mx-auto">
        {/* Heading (no stripe) */}
        <div className="relative text-center">
          <h2
            className={`text-3xl md:text-5xl font-extrabold tracking-tight transition-all duration-700`}
            style={{ color: "#2F2D72", fontFamily: 'Poppins, sans-serif' }}
          >
            What is <span className="text-[#F7BB04]">LAP?</span>
          </h2>
          <p
            className={`mt-3 text-sm md:text-base uppercase tracking-[0.2em] text-[#2F2D72]/70 text-semibold transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0 delay-75" : "opacity-0 translate-y-1"
            }`}
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Loan Against Property
          </p>
          <div className="mx-auto mt-4 mb-10 h-1.5 w-20 rounded-full bg-[#F7BB04]" />
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-10">
          {/* Left: Text card */}
          <div
            className={`md:w-1/2 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-[#F7BB04]/15 via-transparent to-transparent blur-2xl" />
              <div
                className="
                  relative rounded-2xl px-7 py-7
                  bg-white/90 backdrop-blur-sm
                  ring-1 ring-black/5
                  shadow-[0_14px_40px_rgba(0,0,0,0.08)]
                  hover:shadow-[0_22px_56px_rgba(0,0,0,0.12)]
                  transition-shadow duration-500
                "
              >
                <p className="text-base md:text-lg text-[#2F2D72] leading-7 md:leading-8 text-justify">
                  Loan Against Property (LAP) is a secured loan where an immovable asset is pledged as collateral to avail funds with longer tenures and generally lower EMIs than unsecured loans. Funds can be used for business expansion, education, or major expenses while retaining ownership, subject to lender terms and valuation.
                </p>

             <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
  {[
    "Secured loan with property collateral",
    "Typically lower EMIs vs. unsecured",
    "Flexible end-use within policy",
    "Valuation & legal checks apply",
  ].map((b, i) => (
    <li
      key={i}
      className="
        flex items-start gap-3 p-3 rounded-lg
        bg-gradient-to-br from-[#F7BB04]/10 via-white to-[#2F2D72]/5
        shadow-[0_2px_6px_rgba(0,0,0,0.05)]
        hover:shadow-[0_4px_14px_rgba(0,0,0,0.1)]
        transition-all duration-300
        text-[#2F2D72]/90 text-[15px] font-medium
      "
    >
      <span className="flex-shrink-0 mt-0.5 text-[#F7BB04]">
        <FaCheck size={20} /> {/* increased size for thickness */}
      </span>
      <span>{b}</span>
    </li>
  ))}
</ul>



              </div>
            </div>
          </div>

          {/* Right: Video */}
          <div
            className={`md:w-1/2 flex justify-center transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0 delay-150" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="relative w-full max-w-2xl rounded-2xl overflow-hidden">
              <video
                className="w-full h-full object-cover rounded-2xl shadow-2xl ring-2 ring-[#2F2D72]/60"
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

        {/* CTA strip */}
        <div
          className={`mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0 delay-200" : "opacity-0 translate-y-6"
          }`}
        >
          {[
            { k: "LTV up to", v: "75%" },
            { k: "Typical Tenure", v: "Up to 15–20 yrs" },
            { k: "Use Cases", v: "Business, Education, Consolidation" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="
                rounded-xl px-5 py-4 bg-[#f8fafc] text-[#2F2D72]
                ring-1 ring-black/5 shadow-sm
                flex items-center justify-between
              "
            >
              <span className="text-sm font-bold opacity-80">{item.k}</span>
              <span className="text-base font-bold">{item.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
