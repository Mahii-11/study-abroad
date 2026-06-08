import {
  GraduationCap,
  Globe,
  Landmark,
  Flag,
  UserRound,
} from "lucide-react";

import { 
  Compass, 
  FileCheck, 
  BookOpen, 
  PlaneTakeoff, 
  Home, 
  Coins 
} from "lucide-react";

import { Flame, Users, Wrench, FileText} from "lucide-react";

import { 
  LuHeart, 
  LuUsers, 
  LuGraduationCap, 
  LuUserCheck, 
  LuSparkles, 
  LuZap 
} from 'react-icons/lu';













////////////////////////////////////////////////////////////////////////

export const WhyChooseData = [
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


export const programs = [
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



// 

export const cardData = [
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
]



export const stats = [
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


  export const teamData = [
  {
    id: 1,
    name: 'Sarah Anderson',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
    bio: 'Visionary leader with 15+ years in global education consulting. Sarah founded EduVisa to transform international student placement through innovation and personalized guidance.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Lead Counsellor',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'University Relations Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
  },
  {
    id: 5,
    name: 'Priya Sharma',
    role: 'Student Success Lead',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    linkedinUrl: 'https://linkedin.com',
    whatsappUrl: 'https://wa.me/1234567890',
  },
]


export const pills = [
    { icon: Flame, text: "Hot Courses" },
    { icon: GraduationCap, text: "Popular University" },
    { icon: Users, text: "Free Counselling" },
    { icon: Wrench, text: "Popular Tools" },
    { icon: FileText, text: "Free Mock Test" },
  ];


export const partnerUniversities = [
  { id: 1, name: "University of Wolverhampton", logo: "/logo/logo-1.webp" },
  { id: 2, name: "De Montfort University", logo: "/logo/logo-2.webp" },
  { id: 3, name: "University of Bedfordshire", logo: "/logo/logo-3.webp" },
  { id: 4, name: "University of Gloucestershire", logo: "/logo/logo-4.webp" },
  { id: 5, name: "StudyGroup", logo: "/logo/logo-5.webp" },
  { id: 6, name: "International Business Academy", logo: "/logo/logo-6.webp" },
  { id: 7, name: "Canterbury Christ Church University", logo: "/logo/logo-7.webp", },
  { id: 8, name: "University of Debrecen", logo: "/logo/logo-8.webp" },
  { id: 9, name: "University of Roehampton London", logo: "/logo/logo-9.webp" },
  { id: 10, name: "University of Tasmania", logo: "/logo/logo-10.webp" },
  { id: 11, name: "Ravensbourne University", logo: "/logo/logo-11.webp" },
  { id: 12, name: "ICHM", logo: "/logo/logo-12.webp" },
];






  export const services = [
    {
      id: 1,
      icon: Compass,
      title: "University & Course Selection",
      description: "We filter through thousands of global universities to match you with the exact right program for your career goals.",
      bgClass: "bg-orange-50/70 border-orange-100/60 hover:bg-orange-100/50",
      iconBg: "bg-orange-500/10 text-orange-600",
      curveClass: "rounded-tl-[40px] rounded-br-[40px] rounded-tr-xl rounded-bl-xl"
    },
    {
      id: 2,
      icon: FileCheck,
      title: "Visa Application Assistance",
      description: "Our certified experts guide you through the intricate visa process, ensuring flawless documentation and high success rates.",
      bgClass: "bg-stone-50 border-stone-200/60 hover:bg-stone-100/60",
      iconBg: "bg-black/5 text-black",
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




