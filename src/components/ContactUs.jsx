import  { useState } from 'react';
import { 
  FaGraduationCap, 
  FaUniversity, 
  FaFileAlt, 
  FaWallet, 
  FaPassport,
  FaChevronRight
} from 'react-icons/fa';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    countryCode: '+880',
    mobileNumber: '',
    email: '',
    destination: '',
    startYear: '',
    planTime: '',
    agreeTerms: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // এখানে আপনার সাবমিট লজিক যোগ করতে পারেন
  };

  // বাম পাশের স্টেপগুলোর ডাটা অ্যারে
  const steps = [
    {
      id: 1,
      icon: <FaGraduationCap className="text-orange-600 text-xl" />,
      title: "Choose Your Programme",
      desc: "Select the course that inspires you and shapes your future."
    },
    {
      id: 2,
      icon: <FaUniversity className="text-orange-600 text-xl" />,
      title: "Find Your University",
      desc: "Discover and shortlist top universities with expert guidance."
    },
    {
      id: 3,
      icon: <FaFileAlt className="text-orange-600 text-xl" />,
      title: "Prepare for Tests & Applications",
      desc: "Get support to ace your English language test and craft a strong Statement of Purpose."
    },
    {
      id: 4,
      icon: <FaWallet className="text-orange-600 text-xl" />,
      title: "Secure Funding",
      desc: "Apply for scholarships and manage your finances for a smooth visa process."
    },
    {
      id: 5,
      icon: <FaPassport className="text-orange-600 text-xl" />,
      title: "Visa & Beyond",
      desc: "Prepare confidently for your visa interview and take the first step towards your international future."
    }
  ];

  return (
    <section className="bg-orange-600 text-white py-16 px-4 md:px-8 lg:px-16 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* বাম পাশের কন্টেন্ট সেকশন (5 বা 12 কলামের জায়গা নিবে) */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Your Next Steps to Studying Abroad
            </h2>
            <p className="text-orange-100 max-w-2xl text-sm md:text-base leading-relaxed">
              Unlock a world of global opportunities, personal growth, and career success with 
              a study experience beyond borders. The investment you make today pays off 
              tomorrow with job prospects and extended visa options.
            </p>
          </div>

          {/* স্টেপস লিস্ট */}
          <div className="space-y-6">
            {steps.map((step) => (
              <div key={step.id} className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl flex items-center justify-center shadow-md shrink-0">
                  {step.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg text-white">
                    {step.title}
                  </h3>
                  <p className="text-orange-100 text-sm md:text-base max-w-xl">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ডান পাশের ফর্ম সেকশন (5 বা 12 কলামের জায়গা নিবে) */}
        <div className="lg:col-span-5 bg-white text-black p-6 md:p-8 rounded-2xl shadow-2xl">
          <h3 className="text-xl font-bold text-center mb-6 leading-snug">
            Book Your <span className="text-orange-600 font-extrabold">FREE Consultation</span> Call with Our Certified Counsellors
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <input
                type="text"
                name="fullName"
                required
                placeholder="Full Name *"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              />
            </div>

            {/* Mobile Number */}
            <div className="flex gap-2">
              <input
                type="text"
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="w-20 px-3 py-3 border border-gray-300 rounded-lg text-center bg-gray-50 font-medium text-sm focus:outline-none"
              />
              <input
                type="tel"
                name="mobileNumber"
                required
                placeholder="Mobile Number *"
                value={formData.mobileNumber}
                onChange={handleChange}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              />
            </div>

            {/* Email ID */}
            <div>
              <input
                type="email"
                name="email"
                required
                placeholder="Email ID *"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              />
            </div>

            {/* Destination Dropdown */}
            <div>
              <select
                name="destination"
                required
                value={formData.destination}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm text-gray-700"
              >
                <option value="" disabled>Where do you want to study? *</option>
                <option value="uk">United Kingdom</option>
                <option value="usa">United States</option>
                <option value="canada">Canada</option>
                <option value="australia">Australia</option>
              </select>
            </div>

            {/* Start Year Dropdown */}
            <div>
              <select
                name="startYear"
                required
                value={formData.startYear}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm text-gray-700"
              >
                <option value="" disabled>Which year do you want to start? *</option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
              </select>
            </div>

            {/* Plan Time Dropdown */}
            <div>
              <select
                name="planTime"
                required
                value={formData.planTime}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm text-gray-700"
              >
                <option value="" disabled>When do you plan to start? *</option>
                <option value="jan-feb">January / February</option>
                <option value="sept-oct">September / October</option>
              </select>
            </div>

            {/* Privacy Policy Checkbox */}
            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                id="agreeTerms"
                name="agreeTerms"
                required
                checked={formData.agreeTerms}
                onChange={handleChange}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500 accent-orange-600"
              />
              <label htmlFor="agreeTerms" className="text-xs text-gray-600 leading-tight">
                I agree to AECC's{' '}
                <a href="#privacy" className="text-orange-600 hover:underline font-medium">Privacy Policy</a>
                {' '}and{' '}
                <a href="#terms" className="text-orange-600 hover:underline font-medium">Terms and Conditions</a> *
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-slate-700 hover:bg-black cursor-pointer text-white font-bold py-3.5 px-4 rounded-full flex items-center justify-center gap-2 shadow-md transition duration-300 transform hover:-translate-y-0.5"
              >
                Start My FREE Consultation
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;