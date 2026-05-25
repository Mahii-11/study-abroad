
import { 
  LuHeart, 
  LuUsers, 
  LuGraduationCap, 
  LuUserCheck, 
  LuSparkles, 
  LuZap 
} from 'react-icons/lu';


const cardData = [
  {
    id: 1,
    icon: <LuHeart className="w-8 h-8" />,
    title: "Loved by students",
    description: "IDP is rated 4.8 out of 5 on Google, and 9 out of 10 students would recommend us to their friends and families.",
    linkText: "Discover the IDP difference"
  },
  {
    id: 2,
    icon: <LuUsers className="w-8 h-8" />,
    title: "Counselling right by your side",
    description: "We have 2200+ expert education counsellors, many of whom are also comfortable speaking regional languages.",
    linkText: "Learn More"
  },
  {
    id: 3,
    icon: <LuGraduationCap className="w-8 h-8" />,
    title: "Trusted by 113K students",
    description: "In 2024, IDP helped 1,13,000 students achieve their study abroad dreams! We're here to help you do the same.",
    linkText: "Learn More"
  },
  {
    id: 4,
    icon: <LuUserCheck className="w-8 h-8" />,
    title: "Proud IELTS co-owner",
    description: "IDP co-owns IELTS test. We have 2,000+ test locations across 60+ nations and 260+ computer-delivered IELTS centres.",
    linkText: "Book now"
  },
  {
    id: 5,
    icon: <LuSparkles className="w-8 h-8" />,
    title: "Support through every step",
    description: "We support you at every step, from university & visa applications to pre-departure briefings and post-arrival help.",
    linkText: "Learn More"
  },
  {
    id: 6,
    icon: <LuZap className="w-8 h-8" />,
    title: "Global reach, personalised care",
    description: "IDP has 210+ offices across 35+ nations. You can often meet expert counsellors face-to-face in your city, free of charge.",
    linkText: "Find the nearest IDP office"
  }
];

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Why IDP? টাইটেল এবং কমলা রঙের আন্ডারলাইন বার */}
        <div className="text-left mb-10 pl-2">
          <h2 className="text-3xl font-black text-black tracking-tight flex flex-col gap-2">
            Why IDP?
            <span className="w-10 h-1 bg-orange-600 rounded-full block"></span>
          </h2>
        </div>

        {/* ৩টি কলামের হুবহু রেসপন্সিভ গ্রিড লেআউট */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardData.map((card) => (
            <div 
              key={card.id} 
              className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between items-start transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1"
            >
              <div>
                {/* কমলারঙা রিঅ্যাক্ট আইকন */}
                <div className="mb-5 text-orange-600">
                  {card.icon}
                </div>

                {/* কালো রঙের টাইটেল */}
                <h3 className="text-lg font-extrabold text-black mb-3 tracking-wide">
                  {card.title}
                </h3>

                {/* ডেসক্রিপশন */}
                <p className="text-gray-600 text-sm leading-relaxed font-medium mb-6">
                  {card.description}
                </p>
              </div>

              {/* কমলা রঙের বাটন/লিংক */}
              <a 
                href="#" 
                className="text-orange-600 font-bold text-sm tracking-wide inline-flex items-center gap-1.5 hover:text-orange-700 transition-colors group"
              >
                {card.linkText}
                <span className="transform group-hover:translate-x-1 transition-transform duration-200">&gt;</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}