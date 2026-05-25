import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const programs = [
  {
    id: 1,
    trending: true,
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200&auto=format&fit=crop",
    university: "University Of Liverpool, UK",
    country: "GB",
    title: "MSc in Data Science and Artificial Intelligence",
    duration: "12 MONTHS",
    mode: "ON CAMPUS",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    university: "Trinity College Dublin, Ireland",
    country: "IE",
    title: "MSc in Quantum Fields, Strings and Gravity",
    duration: "12 MONTHS",
    mode: "ON CAMPUS",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=1200&auto=format&fit=crop",
    university: "Cranfield University, UK",
    country: "GB",
    title: "MSc in Aerospace Computational Engineering",
    duration: "12 MONTHS",
    mode: "ON CAMPUS",
  },
  {
    id: 4,
    image:
      "/images/uni-1.jpg",
    university: "Harvard Business Impact",
    country: "US",
    title: "Master of Business Administration",
    duration: "2 YEARS",
    mode: "ONLINE",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop",
    university: "Coventry University, UK",
    country: "GB",
    title: "MSc in Nursing",
    duration: "12 MONTHS",
    mode: "ON CAMPUS",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop",
    university: "Coventry University, UK",
    country: "GB",
    title: "MSc in Nursing",
    duration: "12 MONTHS",
    mode: "ON CAMPUS",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop",
    university: "Coventry University, UK",
    country: "GB",
    title: "MSc in Nursing",
    duration: "12 MONTHS",
    mode: "ON CAMPUS",
  },
];

const FEATURED_IMAGE =
  "/images/featuresProgram.jpg";

const cardVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 72 : -72,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -72 : 72,
    scale: 0.96,
  }),
};

const cardTransition = {
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1],
};

function useVisibleCardCount() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w >= 1280) setCount(5);
      else if (w >= 1024) setCount(4);
      else if (w >= 768) setCount(3);
      else setCount(1);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
}

function FeaturedBanner({ className = "" }) {
  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden bg-black min-h-[420px] md:min-h-0 md:h-full cursor-pointer ${className}`}
    >
      <img
        src={FEATURED_IMAGE}
        alt=""
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 transition-opacity duration-500 group-hover:opacity-90" />
      <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
        <h3 className="font-serif text-white text-[42px] sm:text-[48px] xl:text-[52px] leading-[0.95] font-light tracking-[-1px] transition-transform duration-500 group-hover:translate-y-[-4px]">
          Future
          <br />
          Ready
          <br />
          Programs
        </h3>
      </div>
    </motion.article>
  );
}

function ProgramCard({ program }) {
  return (
    <motion.article
      layout
      initial={false}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full min-h-[420px] flex-col overflow-hidden bg-[#ececec] cursor-pointer transition-colors duration-500 ease-out hover:bg-orange-500 md:min-h-0"
    >
      <div className="relative h-[200px] shrink-0 overflow-hidden sm:h-[210px]">
        <img
          src={program.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#0a2540]/0 transition-colors duration-500 group-hover:bg-[#0a2540]/20" />
        {program.trending && (
          <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-[#0a2540] transition-colors duration-500 group-hover:bg-white/95">
            Trending
          </span>
        )}
      </div>

      <div className="relative flex flex-1 flex-col p-5 font-sans">
        <div className="mb-3 flex items-start justify-between gap-3">
          <p className="max-w-[75%] text-[12px] font-semibold leading-snug text-[#22384a] transition-colors duration-500 ease-out group-hover:text-white/85 sm:text-[13px]">
            {program.university}
          </p>
          <span className="shrink-0 font-serif text-[26px] font-light leading-none text-[#22384a] transition-colors duration-500 ease-out group-hover:text-white sm:text-[28px]">
            {program.country}
          </span>
        </div>

        <h4 className="mb-6 font-serif text-[26px] font-normal leading-[1.12] text-[#0a2540] transition-colors duration-500 ease-out group-hover:text-white sm:text-[30px] xl:text-[32px]">
          {program.title}
        </h4>

        <div className="mb-auto space-y-1">
          <p className="text-[11px] font-bold tracking-[0.08em] text-[#0a2540] uppercase transition-colors duration-500 ease-out group-hover:text-white/80 sm:text-[12px]">
            {program.duration}
          </p>
          <p className="text-[11px] font-bold tracking-[0.08em] text-[#0a2540] uppercase transition-colors duration-500 ease-out group-hover:text-white/80 sm:text-[12px]">
            {program.mode}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between pt-2">
          <span className="text-[12px] font-bold tracking-[0.06em] text-[#0a2540] uppercase transition-colors duration-500 ease-out group-hover:text-white sm:text-[13px]">
            VIEW DETAILS
          </span>
          <ArrowRight
            className="h-4 w-4 stroke-[1.5] text-[#0a2540] transition-all duration-500 ease-out group-hover:translate-x-1.5 group-hover:text-white"
            aria-hidden
          />
        </div>
      </div>
    </motion.article>
  );
}

function AnimatedProgramCard({ program, direction, index }) {
  return (
    <motion.div
      layout
      custom={direction}
      variants={cardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        ...cardTransition,
        delay: index * 0.06,
      }}
      className="h-full min-h-[420px] md:min-h-0"
    >
      <ProgramCard program={program} />
    </motion.div>
  );
}

export default function LearningPrograms() {
  const visibleCount = useVisibleCardCount();
  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const maxStart = Math.max(0, programs.length - visibleCount);
  const canGoLeft = startIndex > 0;
  const canGoRight = startIndex < maxStart;

  const clampIndex = useCallback(
    (index) => Math.min(Math.max(0, index), maxStart),
    [maxStart],
  );


  const slide = (dir) => {
    const step = dir === "left" ? -1 : 1;
    setDirection(step);
    setStartIndex((prev) => clampIndex(prev + step));
  };

  const visiblePrograms = programs.slice(
    startIndex,
    startIndex + visibleCount,
  );

  return (
    <section className="bg-[#f3f3f3] py-12 md:py-16 overflow-hidden font-sans">
      <div className="max-w-[1600px] mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-10 mb-10 md:mb-12">
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-4 lg:gap-6">
              <h2 className="font-serif text-[36px] sm:text-[44px] md:text-[52px] xl:text-[55px] leading-[1] font-light text-[#0a2540] tracking-[-2px] shrink-0">
                Explore Your
                <br />
                Learning Path
              </h2>
              <div className="hidden lg:block flex-1 h-px bg-[#9aa8b3] mt-8 min-w-[40px]" />
            </div>
          </div>

          <p className="font-sans text-[#0a2540] text-base md:text-lg leading-[1.55] lg:text-right lg:max-w-[300px] shrink-0">
            Find the perfect programs
            <br />
            to fast-track your career.
          </p>
        </div>

        <div className="md:hidden flex flex-col gap-3 overflow-hidden">
          <FeaturedBanner />
          <AnimatePresence mode="popLayout" custom={direction}>
            {visiblePrograms.map((program, index) => (
              <AnimatedProgramCard
                key={program.id}
                program={program}
                direction={direction}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 auto-rows-fr min-h-[520px] overflow-hidden">
          <FeaturedBanner />
          <AnimatePresence mode="popLayout" custom={direction}>
            {visiblePrograms.map((program, index) => (
              <AnimatedProgramCard
                key={program.id}
                program={program}
                direction={direction}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-end gap-6 mt-8 md:mt-10">
          <motion.button
            type="button"
            onClick={() => slide("left")}
            disabled={!canGoLeft}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous programs"
            className="text-[#b8c5ce] hover:text-[#0a2540] disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ArrowLeft className="h-6 w-6 stroke-[1.25]" />
          </motion.button>

          <motion.button
            type="button"
            onClick={() => slide("right")}
            disabled={!canGoRight}
            whileTap={{ scale: 0.9 }}
            aria-label="Next programs"
            className="text-[#0a2540] hover:opacity-70 disabled:opacity-30 disabled:pointer-events-none transition-opacity"
          >
            <ArrowRight className="h-6 w-6 stroke-[1.25]" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
