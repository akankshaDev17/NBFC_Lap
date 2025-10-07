// ChooseUs.jsx
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import chooseImg from "../assets/choose.jpg"; // Replace with actual image path

export default function ChooseUs() {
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
      title: "Simplified Process",
      text: "We eliminate unnecessary paperwork, making it easy and hassle-free to avail LAP.",
    },
    {
      title: "Competitive Rates",
      text: "Enjoy interest rates ranging from just 11% to 13%, keeping your repayments affordable.",
    },
    {
      title: "Flexible Loan Amounts",
      text: "Get loans starting from ₹30 lakhs up to ₹5 crores to meet personal or professional needs.",
    },
    {
      title: "High Loan-to-Value Ratio",
      text: "Leverage up to 75% of your property’s market value without losing ownership.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={`w-full py-16 px-4 md:px-16 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Left Image (Static now) */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={chooseImg}
            alt="Why Choose Us"
            className="w-full max-w-md"
          />
        </div>

        {/* Right Content - Slider */}
        <div className="md:w-1/2 w-full">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#2F2D72] text-center md:text-left">
            Why Choose Us?
          </h2>

          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            className="pb-10"
          >
            {cards.map((card, index) => (
              <SwiperSlide key={index}>
                <div
                  className="p-6 rounded-xl shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-float"
                  style={{
                    background: "linear-gradient(to top, #F7BB04, #ffffff)",
                  }}
                >
                  <h3 className="text-xl font-semibold mb-3 text-[#2F2D72]">
                    {card.title}
                  </h3>
                  <p className="text-gray-800">{card.text}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
