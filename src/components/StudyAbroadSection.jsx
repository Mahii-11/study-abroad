import { Flame, GraduationCap, Users, Wrench, FileText, Play } from "lucide-react";

export default function StudyAbroadSection() {
  const pills = [
    { icon: Flame, text: "Hot Courses" },
    { icon: GraduationCap, text: "Popular University" },
    { icon: Users, text: "Free Counselling" },
    { icon: Wrench, text: "Popular Tools" },
    { icon: FileText, text: "Free Mock Test" },
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/50 font-sans antialiased">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black tracking-tight leading-[1.15]">
            Learn About The Best Study Abroad Deals With{' '}
            <span className="text-orange-600 relative inline-block">
              Eduvisors
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            We’re just a call away – get free expert guidance from the comfort of your home.
          </p>
        </div>

        {/* Premium Interactive Pills */}
        <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
          {pills.map((item, i) => {
            const Icon = item.icon;
            return (
              <button
                key={i}
                className="flex items-center gap-3 px-6 py-3.5 rounded-full bg-white border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_20px_rgba(234,88,12,0.1)] hover:border-orange-200 transition-all duration-300 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-orange-600 transition-colors duration-300">
                  <Icon size={16} className="text-orange-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="font-semibold text-sm text-gray-800 group-hover:text-black transition-colors duration-300">
                  {item.text}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Feature Card */}
        <div className="mt-16 bg-white rounded-[32px] p-8 md:p-16 border border-gray-100 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-50/40 rounded-full blur-3xl -z-0 pointer-events-none" />
          
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
            
            {/* Left Content */}
            <div className="space-y-6">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 font-bold text-xs uppercase tracking-wider border border-orange-100">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse"></span>
                Feature
              </span>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black leading-[1.1]">
                Your Global Journey <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-800 to-orange-600">
                  Starts Here
                </span>
              </h3>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl font-medium">
                At Eduvisors, we turn your study abroad dreams into reality. 
                With 17+ years of expertise, personalized guidance, and trusted 
                global university partnerships, we make every step from 
                applications to visas smooth and stress-free.
              </p>

              <div className="pt-2">
                <button className="bg-black hover:bg-orange-600 text-white text-sm font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-orange-500/20 cursor-pointer">
                  Explore Pathways
                </button>
              </div>
            </div>

            {/* Right Video Mockup */}
            <div className="relative group">
              {/* Premium Shadow Effect */}
              <div className="absolute inset-4 bg-orange-600/10 rounded-[24px] blur-2xl group-hover:bg-orange-600/20 transition-all duration-500" />
              
              <div className="relative overflow-hidden rounded-[24px] border border-gray-100 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&auto=format&fit=crop&q=80"
                  alt="Eduvisors global journey"
                  className="w-full h-[360px] md:h-[400px] object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
              </div>

              {/* Modern Animated Play Button */}
              <button className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-white shadow-2xl flex items-center justify-center group cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 z-20">
                {/* Ripples effect */}
                <span className="absolute inset-0 rounded-full bg-white/80 animate-ping opacity-75 group-hover:duration-1000"></span>
                
                <div className="w-16 h-16 rounded-full bg-orange-600 flex items-center justify-center transition-colors group-hover:bg-orange-700 z-10 shadow-inner">
                  <Play size={20} className="text-white fill-white ml-1 transition-transform group-hover:scale-110" />
                </div>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}