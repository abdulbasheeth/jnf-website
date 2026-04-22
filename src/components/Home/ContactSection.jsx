import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, AlertCircle, CheckCircle } from 'lucide-react';

const JandFHoldingsContact = ({ whatsappNumber = '971568249900' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    countryCode: '+971', // default UAE
    phoneNumber: '',
    serviceCategory: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (errorMessage) setErrorMessage('');
    if (popupBlocked) setPopupBlocked(false);

    if (name === 'phoneNumber') {
      const numericValue = value.replace(/\D/g, '');
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const resetForm = () => {
    setFormData((prev) => ({
      fullName: '',
      phoneNumber: '',
      serviceCategory: '',
      message: '',
      countryCode: prev.countryCode,
    }));
    setErrorMessage('');
    setPopupBlocked(false);
    setFallbackUrl('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.phoneNumber) {
      setErrorMessage('Please enter your phone number.');
      return;
    }
    if (!formData.serviceCategory) {
      setErrorMessage('Please select a service category.');
      return;
    }

    setIsLoading(true);
    setPopupBlocked(false);
    setFallbackUrl('');

    const fullPhoneNumber = `${formData.countryCode} ${formData.phoneNumber}`;
    const rawMessage = `*Full Name:* ${formData.fullName}
*Phone:* ${fullPhoneNumber}
*Service Category:* ${formData.serviceCategory}
*Message:* ${formData.message || '—'}

*Submitted via website contact form*`;

    const encodedMessage = encodeURIComponent(rawMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    setFallbackUrl(whatsappUrl);

    if (typeof window !== 'undefined') {
      const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!openedWindow || openedWindow.closed || typeof openedWindow === 'undefined') {
        setPopupBlocked(true);
        setIsLoading(false);
        return;
      }
    } else {
      setIsLoading(false);
      return;
    }

    setIsSubmitted(true);
    setIsLoading(false);
    resetForm();

    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  const countries = [
    { code: '+971', flag: '🇦🇪', name: 'UAE' },
    { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
    { code: '+974', flag: '🇶🇦', name: 'Qatar' },
    { code: '+965', flag: '🇰🇼', name: 'Kuwait' },
    { code: '+968', flag: '🇴🇲', name: 'Oman' },
    { code: '+973', flag: '🇧🇭', name: 'Bahrain' },
    { code: '+962', flag: '🇯🇴', name: 'Jordan' },
    { code: '+20', flag: '🇪🇬', name: 'Egypt' },
    { code: '+1', flag: '🇺🇸', name: 'USA' },
    { code: '+44', flag: '🇬🇧', name: 'UK' },
    { code: '+91', flag: '🇮🇳', name: 'India' },
    { code: '+92', flag: '🇵🇰', name: 'Pakistan' },
  ];

  const getCurrentFlag = () => {
    const country = countries.find(c => c.code === formData.countryCode);
    return country ? country.flag : '🌍';
  };

  const contactBlocks = [
    {
      icon: MapPin,
      label: 'Visit Us',
      value: 'Convention Tower, 11th floor, Dubai',
      detail: 'Dubai World Trade Center',
    },
    {
      icon: Phone,
      label: 'Private Line',
      value: '+971 56 824 9900',
      detail: 'Direct Relationship Manager',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'jnfholdings@gmail.com',
      detail: 'Response within 2 hours',
    },
    {
      icon: Clock,
      label: 'Working Hours',
      value: 'Monday – Friday',
      detail: '9:00 AM – 5:00 PM (GST)',
    },
  ];

  const serviceOptions = [
    'Wealth Management',
    'Corporate Advisory',
    'Private Equity',
    'Real Estate Investment',
    'Family Office Services',
    'Other Inquiry',
  ];

  return (
    <section id='contact-section' className="jf-contact-section relative w-full bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-100/20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-20 md:py-28 lg:py-7 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20 animate-fade-up opacity-0" style={{ animationFillMode: 'forwards' }}>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#4C5F7F] tracking-tight leading-[1.15] mb-4">
            Start Your Journey
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-light">
            Connect with our advisory team for bespoke wealth and investment solutions.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid -mt-4 grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-14 items-start">
          {/* LEFT COLUMN */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
              {contactBlocks.map((block, idx) => (
                <div
                  key={idx}
                  className="group relative bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-up opacity-0 hover:border-blue-200"
                  style={{
                    animationDelay: `${idx * 100}ms`,
                    animationFillMode: 'forwards',
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center text-blue-700 group-hover:scale-110 transition-transform duration-300 shadow-sm shrink-0">
                      <block.icon size={22} strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1.5 font-body group-hover:text-blue-500 transition-colors">
                        {block.label}
                      </h3>
                      <p className="text-[#4C5F7F] font-bold text-lg leading-tight mb-1 font-body">
                        {block.value}
                      </p>
                      <p className="text-slate-500 text-sm font-medium font-body">
                        {block.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div
              className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 transition-all duration-500 hover:shadow-2xl group animate-fade-up opacity-0"
              style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
            >
              <div className="relative w-full h-72 md:h-80">
                <iframe
                  title="Convention Tower DWTC Dubai Map"
                  className="w-full h-full transition-all duration-700 grayscale-[30%] group-hover:grayscale-0 group-hover:scale-[1.02]"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.083!2d55.2866974!3d25.222193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f42eb221d7191%3A0x4bc73e6300e2825d!2sConvention%20Tower!5e0!3m2!1sen!2sae!4v1744831234567!5m2!1sen!2sae"
                />
              </div>
              <div className="bg-white/95 backdrop-blur-md p-4 border-t border-slate-100 text-center">
                <p className="text-slate-500 text-sm font-semibold flex items-center justify-center gap-2 font-body">
                  <MapPin size={14} className="text-blue-600" /> Convention Tower, DWTC – Al Mustaqbal Street, Dubai
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Contact Form */}
          <div
            className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 lg:p-10 transition-all duration-500 hover:shadow-2xl animate-fade-up opacity-0 relative"
            style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
          >
            <div className="mb-8 pb-6 border-b border-slate-100">
              <h3 className="text-2xl font-bold text-[#4C5F7F] font-heading tracking-tight mb-2">
                Request Consultation
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium font-body">
                Please complete the form below. A dedicated relationship manager will contact you via{' '}
                <span className="text-blue-600 font-bold">WhatsApp</span> shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMessage && (
                <div role="alert" className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm animate-fade-in font-medium">
                  <AlertCircle size={18} />
                  {errorMessage}
                </div>
              )}

              {popupBlocked && fallbackUrl && (
                <div role="alert" className="flex flex-col gap-2 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm">
                  <div className="flex items-center gap-2 font-bold">
                    <AlertCircle size={18} />
                    Popup blocked by your browser.
                  </div>
                  <p>Click the link below to open WhatsApp manually:</p>
                  <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline break-all">
                    {fallbackUrl}
                  </a>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 font-body">
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 font-body"
                  placeholder="Your Name"
                />
              </div>

              {/* Phone Number with Flag */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 font-body">
                  Phone Number <span className="text-red-400">*</span>
                </label>
                <div className="flex gap-3 items-center">
                  <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-3.5">
                    <span className="text-xl">{getCurrentFlag()}</span>
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      className="bg-transparent text-slate-700 font-bold focus:outline-none cursor-pointer font-body pr-6"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right center',
                        backgroundSize: '1rem',
                        appearance: 'none',
                      }}
                    >
                      {countries.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.code}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    inputMode="numeric"
                    autoComplete="tel"
                    className="flex-1 px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 font-body"
                    placeholder="Your Number"
                  />
                </div>
              </div>

              {/* Service Category */}
              <div>
                <label htmlFor="serviceCategory" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 font-body">
                  Service Category <span className="text-red-400">*</span>
                </label>
                <select
                  id="serviceCategory"
                  name="serviceCategory"
                  value={formData.serviceCategory}
                  onChange={handleChange}
                  className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-medium focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 cursor-pointer appearance-none font-body"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748b'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                    backgroundSize: '1rem',
                  }}
                >
                  <option value="" disabled>Select an inquiry type</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 font-body">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-5 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-200 resize-none font-body"
                  placeholder="Brief details about your inquiry..."
                />
              </div>

              {/* Light Color Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full bg-gradient-to-r from-[#BFDBFE] to-[#DDD6FE] text-[#1E3A8A] font-bold py-4 rounded-xl shadow-md hover:shadow-blue-200/50 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 text-base tracking-wide overflow-hidden font-body disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-[#1E3A8A]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Redirecting...
                    </>
                  ) : (
                    <>
                      Send Request
                      <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </span>
                <div className="absolute inset-0 h-full w-full scale-0 rounded-xl transition-all duration-300 group-hover:scale-100 group-hover:bg-white/30"></div>
              </button>

              {isSubmitted && (
                <div role="status" className="mt-4 flex items-center justify-center gap-2 text-sm font-bold text-emerald-700 bg-emerald-50 py-3 px-4 rounded-xl border border-emerald-100 animate-pulse font-body">
                  <CheckCircle size={16} />
                  Success! Redirecting you to WhatsApp...
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

        .jf-contact-section {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        .jf-contact-section .font-heading {
          font-family: 'Playfair Display', serif;
        }
        .jf-contact-section .font-body {
          font-family: 'Inter', sans-serif;
        }
        
        .jf-contact-section .animate-fade-up {
          animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .jf-contact-section .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .jf-contact-section .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        select option {
          background-color: #ffffff;
          color: #0f172a;
          padding: 10px;
        }
        
        select:-moz-focusring {
          color: transparent;
          text-shadow: 0 0 0 #0f172a;
        }
      `}</style>
    </section>
  );
};

export default JandFHoldingsContact;