
import {
  GraduationCap,
  Globe,
  Landmark,
  Flag,
  UserRound,
} from "lucide-react";

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      icon: GraduationCap,
      value: "1.5M+",
      label: "Students Helped",
    },
    {
      id: 2,
      icon: Globe,
      value: "150,000+",
      label: "Global Programs",
    },
    {
      id: 3,
      icon: Landmark,
      value: "1,500+",
      label: "Institutions Globally",
    },
    {
      id: 4,
      icon: Flag,
      value: "180+",
      label: "Nationalities",
    },
    {
      id: 5,
      icon: UserRound,
      value: "10+",
      label: "Years of Expertise",
    },
  ];

  // সেমলেস কন্টিনিউয়াস মুভমেন্টের জন্য অ্যারেকে ডুপ্লিকেট করা হয়েছে
  const continuousStats = [...stats, ...stats];

  return (
    <section className="w-full bg-[#f5f5f5] py-20 overflow-hidden font-sans">
      <div className="w-full mx-auto">
        
        {/* Heading */}
        <h2 className="text-center text-black text-[24px] md:text-[42px] font-black leading-[1.15] tracking-tight max-w-[950px] mx-auto px-6 mb-16">
          The Fastest and Easiest Way
          <br />
          to Successfully Study Abroad
        </h2>

        {/* --- CONTINUOUSLY MOVING TRACK --- */}
        {/* দুই পাশের ফেডিং ইফেক্টের জন্য ইনলাইন স্টাইল মাস্ক ব্যবহার করা হয়েছে */}
        <div 
          className="w-full overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)'
          }}
        >
          {/* index.css থেকে আসা কাস্টম অ্যানিমেশন ক্লাস */}
          <div className="animate-infinite-scroll py-4">
            
            {/* মেইন কার্ড লুপ */}
            {continuousStats.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={`${item.id}-${index}`}
                  className="bg-white rounded-[24px] shadow-[0_8px_30px_rgba(0,0,0,0.03)] border border-gray-100/50 w-[240px] sm:w-[260px] md:w-[270px] h-[220px] md:h-[240px] px-8 flex flex-col justify-center items-start mx-3 sm:mx-4 flex-shrink-0 select-none transition-all duration-300 hover:border-orange-200"
                >
                  {/* অরেঞ্জ ব্র্যান্ড আইকন ব্যাকগ্রাউন্ড */}
                  <div className="w-[50px] h-[50px] md:w-[64px] md:h-[64px] rounded-[18px] bg-orange-50 flex items-center justify-center mb-5">
                    <Icon
                      size={26}
                      strokeWidth={1.8}
                      className="text-orange-600"
                    />
                  </div>

                  {/* কড়া কালো রঙের ভ্যালু */}
                  <h3 className="text-[22px] md:text-[28px] font-black leading-none text-black tracking-tight">
                    {item.value}
                  </h3>

                  {/* লেবেল টেক্সট */}
                  <p className="mt-3 text-[14px] md:text-[15px] text-gray-600 font-bold leading-snug whitespace-normal">
                    {item.label}
                  </p>
                </div>
              );
            })}
            
          </div>
        </div>

      </div>
    </section>
  );
}