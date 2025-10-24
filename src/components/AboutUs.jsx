import { useEffect, useRef, useState } from "react";
import aboutImg from "../assets/about.png"; 

export default function About() {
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

  const imgSrc = typeof aboutImg === "string" ? aboutImg : aboutImg?.default || "";

  return (
    <section
      ref={sectionRef}
      className="
        w-full py-16 md:py-20 overflow-hidden 
        bg-gradient-to-r from-[#eef2ff] via-[#f3f7ff] to-[#eef2ff]
      "
      style={{ fontFamily: 'Roboto, sans-serif' }} // Body font
    >
      <div className="mx-auto w-full max-w-[120rem] px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-12">
          {/* Text Left */}
          <div
            className={`order-2 md:order-1 rounded-xl md:pr-6 transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h2
              className={`text-3xl md:text-4xl font-extrabold tracking-tight text-[#2F2D72] transition-all duration-700 ${
                inView ? "opacity-100 delay-100" : "opacity-0"
              }`}
              style={{ fontFamily: 'Poppins, sans-serif' }} // Heading font
            >
              About <span className="text-[#F7BB04]">Us</span>
            </h2>
            <p
              className={`mt-5 text-[15px] md:text-base text-justify  leading-7 md:leading-8 text-[#2F2D72] transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0 delay-200" : "opacity-0 translate-y-3"
              }`}
            >
              Paul Merchants Finance, a proud subsidiary of the legacy‑rich Paul Merchants Ltd., brings an empowering financial solution Loan Against Property (LAP) to help turn dreams into reality. With a solid foundation built over 34 years, Paul Merchants Ltd. has earned the trust of millions through its diverse portfolio in Forex, Travel, and other customer‑centric services. Throughout its journey, the brand has delivered solutions that enable progress, growth, and expansion for individuals and businesses alike. This initiative is not just about loans; it is about possibilities—using the strength of a home or commercial space to step closer to aspirations. With Paul Merchants Finance, property becomes a powerful asset, and a trusted financial partner walks every step of the way.
            </p>
            <span className="mt-6 hidden md:inline-block h-1 w-24 rounded-full bg-[#F7BB04] animate-pulse" />
          </div>

          {/* Image Right */}
          <div
            className={`order-1 md:order-2 flex justify-center md:justify-end transition-all duration-700 ${
              inView ? "opacity-100 translate-y-0 delay-300" : "opacity-0 translate-y-6"
            }`}
          >
            <div className="relative w-full max-w-xl md:max-w-none md:w-[90%]">
              <img
                src={imgSrc}
                alt="About Paul Merchants Finance"
                className="w-full rounded-xl shadow-xl ring-1 ring-black/5 hover:scale-[1.02] hover:shadow-2xl transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  console.error("About image failed to load:", imgSrc);
                }}
              />
              <div className="pointer-events-none absolute -z-10 -top-6 -left-6 h-28 w-28 rounded-full bg-[#F7BB04]/20 blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
