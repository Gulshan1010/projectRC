import React, { useEffect, useState } from "react";

function DR_doctor() {
  const [isVisible, setIsVisible] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 300);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section - About Me */}
      <section className="min-h-screen bg-[#fef7f6] px-2 sm:px-4 lg:px-6 py-8 sm:py-12 overflow-auto">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
            {/* Left Image */}
            <div className="flex justify-center order-1 lg:order-1">
              <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
                <img
                  src="https://ramacarepolyclinic.ae/wp-content/uploads/2025/06/ec3993ea-4b38-4146-8e1d-f538886be204.jpg.webp"
                  alt="Dr. Varsha Jayasimhan"
                  className="rounded-2xl shadow-xl w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right Text + Info */}
            <div className="text-[#1c4942] space-y-4 sm:space-y-6 order-2 lg:order-2">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-center lg:text-left">
                About Me
              </h2>
              <div className="max-h-[300px] sm:max-h-[400px] lg:max-h-[500px] overflow-y-auto pr-2">
                <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
                  Dr. Varsha Jayasimhan is a millennial Ayurvedic doctor with a
                  Bachelor's degree in Ayurvedic Medicine and Surgery (BAMS) from
                  Amrita School of Ayurveda...
                  <br /><br />
                  She offers comprehensive Ayurvedic consultations and personalized
                  treatment plans to restore balance and well-being. Known for her
                  patient-centered approach, Dr. Varsha is dedicated to helping
                  patients lead healthier lives using Ayurveda...
                </p>
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
                <div className="flex items-center gap-3 sm:gap-4 bg-[#dfeee9] p-3 sm:p-4 rounded-lg shadow-md">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#1c4942] rounded-full flex items-center justify-center text-white text-sm sm:text-base flex-shrink-0">
                    👨‍⚕️
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-[#1c4942]">Position</h4>
                    <p className="text-xs sm:text-sm text-gray-700">Ayurvedic Doctor</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 bg-[#dfeee9] p-3 sm:p-4 rounded-lg shadow-md">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#1c4942] rounded-full flex items-center justify-center text-white text-sm sm:text-base flex-shrink-0">
                    📧
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-[#1c4942]">Qualifications</h4>
                    <p className="text-xs sm:text-sm text-gray-700">
                      BAMS (Ayurveda Medicine & Surgery)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 bg-[#dfeee9] p-3 sm:p-4 rounded-lg shadow-md col-span-1 sm:col-span-2">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#1c4942] rounded-full flex items-center justify-center text-white text-sm sm:text-base flex-shrink-0">
                    🌿
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-[#1c4942]">Specialty</h4>
                    <p className="text-xs sm:text-sm text-gray-700">
                      Ayurvedic Consultations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="bg-[#fef7f6] py-8 sm:py-12 px-2 sm:px-4 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Left Column */}
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1c4942] text-center xl:text-left">
                Know about Dr. Varsha Jayasimhan
              </h2>
              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                Dr. Varsha Jayasimhan is a millennial Ayurvedic doctor with a Bachelor's
                degree in Ayurvedic Medicine and Surgery (BAMS) from Amrita School of
                Ayurveda, affiliated with Amrita Vishwa Vidyapeetham University in India.
              </p>
              <ul className="list-none space-y-2 sm:space-y-3 text-gray-700 text-sm sm:text-base">
                {[
                  "Personalized Holistic Care",
                  "Pain Management Specialist",
                  "Gut Health and Digestive Wellness",
                  "Collaborative Wellness Approach",
                  "Detoxification and Panchakarma Therapy",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 sm:gap-3">
                    <span className="text-green-600 text-sm sm:text-base flex-shrink-0">✔</span>
                    <span className="break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column */}
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1c4942] text-center xl:text-left">
                My expertise
              </h2>
              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                Our dermatologists specialize in comprehensive skincare, including
                preventive, medical, and cosmetic treatments.
              </p>

              {/* Progress Bars */}
              <div className="space-y-4 sm:space-y-6">
                {[
                  { label: "Detoxification and Panchakarma Therapy", value: 85 },
                  { label: "Stress Management and Mental Wellbeing", value: 90 },
                  { label: "Advanced Treatments", value: 94 },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-800 font-medium text-xs sm:text-sm lg:text-base break-words flex-1 pr-2">
                        {item.label}
                      </span>
                      <span className="text-gray-600 text-xs sm:text-sm flex-shrink-0">
                        {item.value}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3">
                      <div
                        className="bg-[#1c4942] h-2 sm:h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: animate ? `${item.value}%` : "0%",
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="min-h-screen bg-[#fef7f6] px-2 sm:px-4 lg:px-6 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-12">
            {/* Left: Image */}
            <div className="w-full lg:w-1/2 max-w-lg lg:max-w-none order-2 lg:order-1">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg relative">
                <img
                  src="https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/contact-us-image.jpg"
                  alt="Skin Treatment"
                  className="w-full h-64 sm:h-80 lg:h-96 xl:h-auto object-cover"
                />
                <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 text-white bg-black bg-opacity-50 p-2 sm:p-3 rounded-lg">
                  <p className="text-sm sm:text-base lg:text-lg font-semibold">🗓 Opening Hours</p>
                  <p className="text-xs sm:text-sm">Monday – Sunday : 10:00 AM to 10:00 PM</p>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="w-full lg:w-1/2 order-1 lg:order-2">
              <div className={`transition-all duration-800 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-green-900 mb-3 sm:mb-4 text-center lg:text-left">
                  Get in touch with us
                </h2>
                <p className="text-gray-700 mb-6 sm:mb-8 text-sm sm:text-base text-center lg:text-left">
                  Have questions or need assistance? Reach out to us for expert guidance,
                  personalized solutions, and exceptional support. We're here to help!
                </p>
                
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    <input
                      type="email"
                      placeholder="E-mail"
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <input
                      type="email"
                      placeholder="E-mail Address"
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    <input
                      type="tel"
                      placeholder="Phone No."
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <input
                      type="date"
                      placeholder="Date"
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    <select className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600">
                      <option>Time</option>
                      <option>10:00-11:00</option>
                      <option>11:00-12:00</option>
                      <option>12:00-01:00</option>
                    </select>
                  </div>
                  
                  <textarea
                    rows="4"
                    placeholder="Write Message"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600 resize-vertical min-h-[100px]"
                  ></textarea>
                  
                  <button
                    type="button"
                    className="w-full sm:w-auto bg-[#1C4942] text-white py-2 sm:py-3 px-6 sm:px-8 text-sm sm:text-base rounded-lg hover:bg-[#1C4942] transition-colors duration-300 font-medium"
                    
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-[#1C4942] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">
                RamaCare Clinic
              </h3>
              <p className="text-gray-300 mb-4">
                Your trusted partner in achieving beautiful, healthy skin
                through advanced treatments and personalized care.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-700 cursor-pointer transition-colors">
                  <span className="text-sm font-bold text-[#1C4942]">f</span>
                </div>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-700 cursor-pointer transition-colors">
                  <span className="text-sm font-bold text-[#1C4942]">t</span>
                </div>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-700 cursor-pointer transition-colors">
                  <span className="text-sm font-bold text-[#1C4942]">i</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {[
                  
                  "Our Doctors",
                  "Treatments",
                  "Before & After",
                  "Contact",
                  "Book Appointment",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="/contact"
                      className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <div className="w-3 h-3" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">
                Our Services
              </h3>
              <ul className="space-y-2">
                {[
                  "Acne Treatment",
                  "Anti-aging",
                  "Laser Therapy",
                  "Botox & Fillers",
                  "Chemical Peels",
                  "Microneedling",
                ].map((service) => (
                  <li key={service}>
                    <a
                      href="/services"
                      className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <div className="w-3 h-3" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">
                Contact Info
              </h3>
              <div className="space-y-3 text-gray-300">
                <p>📍 123 Beauty Street, Health City, HC 12345</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>✉️ info@radiantskin.com</p>
                <p>🕒 Mon-Sat: 9AM-7PM</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default DR_doctor;