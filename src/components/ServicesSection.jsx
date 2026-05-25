
import { 
  Compass, 
  FileCheck, 
  BookOpen, 
  PlaneTakeoff, 
  Home, 
  Coins 
} from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      icon: Compass,
      title: "University & Course Selection",
      description: "We filter through thousands of global universities to match you with the exact right program for your career goals.",
      bgClass: "bg-orange-50/70 border-orange-100/60 hover:bg-orange-100/50",
      iconBg: "bg-orange-500/10 text-orange-600",
      // কাস্টম কার্ভ: ওপরের বামে এবং নিচের ডানে বড় রাউন্ড
      curveClass: "rounded-tl-[40px] rounded-br-[40px] rounded-tr-xl rounded-bl-xl"
    },
    {
      id: 2,
      icon: FileCheck,
      title: "Visa Application Assistance",
      description: "Our certified experts guide you through the intricate visa process, ensuring flawless documentation and high success rates.",
      bgClass: "bg-stone-50 border-stone-200/60 hover:bg-stone-100/60",
      iconBg: "bg-black/5 text-black",
      // অল্টারনেট কার্ভ স্টাইল (ওপরের ডানে এবং নিচের বামে বড় রাউন্ড)
      curveClass: "rounded-tr-[40px] rounded-bl-[40px] rounded-tl-xl rounded-br-xl"
    },
    {
      id: 3,
      icon: BookOpen,
      title: "Test Preparation (IELTS/PTE)",
      description: "Get access to exclusive premium mock tests, resources, and expert tips to ace your language proficiency exams easily.",
      bgClass: "bg-orange-50/40 border-orange-100/40 hover:bg-orange-50/80",
      iconBg: "bg-orange-600/10 text-orange-600",
      curveClass: "rounded-tl-[40px] rounded-br-[40px] rounded-tr-xl rounded-bl-xl"
    },
    {
      id: 4,
      icon: PlaneTakeoff,
      title: "Pre-Departure Briefings",
      description: "Know what to pack, airport protocols, and cultural insights before you fly, so you feel confident from day one.",
      bgClass: "bg-stone-50 border-stone-200/60 hover:bg-stone-100/60",
      iconBg: "bg-black/5 text-black",
      curveClass: "rounded-tr-[40px] rounded-bl-[40px] rounded-tl-xl rounded-br-xl"
    },
    {
      id: 5,
      icon: Home,
      title: "Accommodation & Forex",
      description: "Finding safe student housing and converting currency can be stressful—we handle the heavy lifting for you safely.",
      bgClass: "bg-orange-50/70 border-orange-100/60 hover:bg-orange-100/50",
      iconBg: "bg-orange-500/10 text-orange-600",
      curveClass: "rounded-tl-[40px] rounded-br-[40px] rounded-tr-xl rounded-bl-xl"
    },
    {
      id: 6,
      icon: Coins,
      title: "Scholarship Guidance",
      description: "Maximize your chances of securing fully-funded or partial global scholarships with our expert profile editing.",
      bgClass: "bg-stone-50 border-stone-200/60 hover:bg-stone-100/60",
      iconBg: "bg-black/5 text-black",
      curveClass: "rounded-tr-[40px] rounded-bl-[40px] rounded-tl-xl rounded-br-xl"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white font-sans antialiased">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-orange-600 font-bold text-xs uppercase tracking-widest bg-orange-50 px-4 py-1.5 rounded-full border border-orange-100">
            What We Do
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black text-black tracking-tight leading-none">
            Services That We Provide
          </h2>
          <div className="w-12 h-1 bg-orange-600 rounded-full mx-auto mt-5"></div>
        </div>

        {/* --- 3 Column Curved Grid Layout --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className={`group p-8 md:p-10 border flex flex-col justify-between items-start transition-all duration-500 relative overflow-hidden backdrop-blur-sm cursor-pointer ${service.bgClass} ${service.curveClass} shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_40px_rgba(234,88,12,0.05)] hover:-translate-y-1`}
              >
                {/* কার্ডের পেছনের মডার্ন সফট গ্লো এফেক্ট (Hover করলে অরেঞ্জ ট্র্যাকিং জুম হবে) */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-orange-200/10 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-all duration-500" />
                
                <div className="w-full">
                  {/* আইকন কন্টেইনার */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 shadow-sm ${service.iconBg}`}>
                    <Icon size={24} strokeWidth={2} />
                  </div>

                  {/* সার্ভিস টাইটেল */}
                  <h3 className="text-xl font-black text-black tracking-tight mb-4 group-hover:text-orange-600 transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* ডেসক্রিপশন */}
                  <p className="text-gray-600 text-sm leading-relaxed font-semibold">
                    {service.description}
                  </p>
                </div>

                {/* নিচের অ্যাকশন বাটন / অ্যারো */}
                <div className="mt-8 pt-4 w-full border-t border-dashed border-gray-200/60 flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-400 group-hover:text-black transition-colors">
                    Read More
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-sm text-gray-700 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300 transform group-hover:translate-x-1">
                    <span className="text-xs font-black">&rarr;</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}