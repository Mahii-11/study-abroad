import  { useState, useEffect, useRef } from 'react';

const cardData = [
  {
    id: 1,
    title: "Why Choose Eduvisors",
    image: "/images/image-1.jpg"
  },
  {
    id: 2,
    title: "Benefits of Studying Abroad",
    image: "/images/image-2.jpg"
  },
  {
    id: 3,
    title: "Partner Universities",
    image: "images/image-4.jpg"
  },
  {
    id: 4,
    title: "Our Credentials",
    image: "/images/image-5.jpg"
  }
];

export default function EduvisorsSection() {
  // Desktop-এর জন্য Hover state ম্যানেজ করার জন্য (ডিফল্ট ১ নম্বর কার্ড অ্যাক্টিভ)
  const [activeCard, setActiveCard] = useState(1);
  
  // Mobile Slider-এর জন্য state
  const [currentSlide, setCurrentSlide] = useState(0);
  const timeoutRef = useRef(null);

  // Mobile Auto Slider Logic (প্রতি ৩ সেকেন্ড পর পর স্লাইড পরিবর্তন হবে)
  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setCurrentSlide((prevSlide) =>
          prevSlide === cardData.length - 1 ? 0 : prevSlide + 1
        ),
      3000 // 3 seconds
    );

    return () => {
      resetTimeout();
    };
  }, [currentSlide]);

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* হেডার সেকশন */}
        <div className="text-center mb-10">
          <h2 className="text-[36px] sm:text-[44px] md:text-[52px] xl:text-[55px] leading-[1] font-light text-[#0a2540] tracking-[-2px] shrink-0">
            We Help Individual Become their Best Version
          </h2>
          <p className="text-gray-700 text-xs sm:text-sm max-w-xl mx-auto font-medium">
            Eduvisors is driven by a passion to help students reach their educational goals.
          </p>
        </div>

        {/* ================= DESKTOP VERSION (Large Screens) ================= */}
        <div className="hidden md:grid grid-cols-4 gap-6">
          {cardData.map((card) => {
            const isActive = activeCard === card.id;
            return (
              <div 
                key={card.id} 
                onMouseEnter={() => setActiveCard(card.id)}
                onMouseLeave={() => setActiveCard(1)} // মাউস সরালে আবার ১ম কার্ড অ্যাক্টিভ হবে
                className="relative h-[460px] rounded-2xl overflow-hidden shadow-md cursor-pointer border border-gray-100 bg-gray-100"
              >
                {/* ইমেজ জুম অ্যানিমেশন */}
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out ${isActive ? 'scale-105' : 'scale-100'}`}
                />

                {/* অরেঞ্জ ওভারলে কন্টেইনার */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-t from-orange-600 via-orange-600/90 to-transparent flex flex-col justify-end p-6 transition-transform duration-500 ease-in-out ${
                    isActive ? 'translate-y-0' : 'translate-y-[82%]'
                  }`}
                >
                  <h3 className="text-xl font-black text-white tracking-wide drop-shadow-sm">
                    {card.title}
                  </h3>
                  
                  <p className={`text-white/90 text-xs font-medium mt-3 transition-opacity duration-300 delay-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}>
                    Click to explore more details about {card.title}.
                  </p>
                </div>
              </div>
            );
          })}
        </div>


        {/* ================= MOBILE VERSION (Smooth Auto Slider) ================= */}
        <div className="block md:hidden relative max-w-sm mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-lg h-[400px]">
            <div 
              className="flex h-full transition-transform duration-700 ease-in-out"
              style={{ transform: `translate3d(${-currentSlide * 100}%, 0, 0)` }}
            >
              {cardData.map((card) => (
                <div key={card.id} className="min-w-full h-full relative flex-shrink-0">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover"
                  />
                  {/* মোবাইলে সবসময় টাইটেলটি সুন্দরভাবে দেখানোর জন্য ফিক্সড অরেঞ্জ ওভারলে */}
                  <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-orange-600/40 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-xl font-black text-white tracking-wide">
                      {card.title}
                    </h3>
                    <p className="text-white/80 text-xs font-medium mt-2">
                      Swipe or waits to see more
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* স্লাইডারের নিচের ছোট ডট (Dots Indicator) */}
          <div className="flex justify-center gap-2 mt-4">
            {cardData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-6 bg-orange-600' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}