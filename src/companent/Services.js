import React from "react";
import { FaCheck, FaPlay, FaQuoteLeft, FaStar } from "react-icons/fa";
import Slider from "react-slick";

const services = [
  {
    title: "Dermal Fillers",
    description:
      "From preventive care to specialized treatments, our wide range.",
    image:
      "https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/service-image-1.jpg",
    icon: "/icons/box.svg",
    link: "/services/dermal-fillers",
  },
  {
    title: "Chemical Peels",
    description:
      "From preventive care to specialized treatments, our wide range.",
    image:
      "https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/service-image-2.jpg",
    icon: "/icons/globe.svg",
    link: "/services/chemical-peels",
  },
  {
    title: "Acne Treatment",
    description:
      "From preventive care to specialized treatments, our wide range.",
    image:
      "https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/service-image-3.jpg",
    icon: "/icons/box.svg",
    link: "/services/acne-treatment",
  },
  {
    title: "Botox Treatment",
    description:
      "From preventive care to specialized treatments, our wide range.",
    image:
      "https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/service-image-1.jpg",
    icon: "/icons/box.svg",
    link: "/services/botox-treatment",
  },
  {
    title: "Laser Therapy",
    description:
      "From preventive care to specialized treatments, our wide range.",
    image:
      "https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/service-image-2.jpg",
    icon: "/icons/globe.svg",
    link: "/services/laser-therapy",
  },
  {
    title: "Skin Rejuvenation",
    description:
      "From preventive care to specialized treatments, our wide range.",
    image:
      "https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/service-image-3.jpg",
    icon: "/icons/box.svg",
    link: "/services/skin-rejuvenation",
  },
];

function Services() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1 },
      },
    ],
  };
  return (
    <div>
      <div className="bg-[#254D42] text-white py-20 px-4 rounded-3xl  md: mt-6 relative overflow-hidden animate-fadeInDown">
        {/* Left SVG decoration */}
        <div className="absolute top-8 left-8 opacity-20 hidden md:block">
          <svg
            width="100"
            height="100"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
          >
            <path d="M0,60 C20,40 40,80 60,60" />
            <path d="M10,80 C30,50 50,100 70,70" />
          </svg>
        </div>

        {/* Right SVG decoration */}
        <div className="absolute bottom-8 right-8 opacity-20 hidden md:block rotate-180">
          <svg
            width="100"
            height="100"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
          >
            <path d="M0,60 C20,40 40,80 60,60" />
            <path d="M10,80 C30,50 50,100 70,70" />
          </svg>
        </div>

        {/* Main Content */}
        <div className="text-center relative z-10">
          <h1 className="text-3xl md:text-5xl font-semibold">Our Services</h1>
          <p className="mt-4 text-sm md:text-base text-gray-200">
            Home/services
          </p>
        </div>
      </div>

      <div className="bg-[#f9f3f2] py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <a
            key={index}
            href={service.link}
            className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer transform hover:scale-105 transition-all duration-300"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C4942] via-green-700/30 to-transparent group-hover:from-[#1C4942]/90 transition-all duration-300"></div>
            <div className="absolute bottom-5 left-5 text-white z-10">
              
              <h3 className="text-xl font-semibold group-hover:text-green-100">{service.title}</h3>
              <p className="text-sm group-hover:text-gray-200">{service.description}</p>
              
            </div>
          </a>
        ))}
      </div>
    </div>

      <section className="w-full bg-[#f9f3f2] py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left Side - Image with overlay */}
          <div className="relative rounded-3xl overflow-hidden shadow-lg">
            <img
              src="https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/why-choose-image.jpg" // Replace with your image
              alt="Dermatology"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C4942] via-green-700/50 to-transparent"></div>
           
          </div>

          {/* Right Side - Text Content */}
          <div>
            <p className="text-sm text-gray-600 mb-1">Our Process</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-green-900 mb-4 leading-snug">
              Expert dermatology care for healthy, radiant skin
            </h2>
            <p className="text-gray-700 mb-6">
              From preventive care to specialized treatments, our wide range of
              services is designed to support your health at every stage.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-6">
              {[
                "Expert Dermatologists",
                "Advanced Technology",
                "Effective Solutions",
                "Personalized Care",
                "Comprehensive Services",
                "Comfortable Environment",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-green-900">
                  <FaCheck className="text-green-700" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            

            <p className="text-sm mt-4 text-gray-700">
              Your skin’s transformation starts here –{" "}
              <a
                href="/contact"
                className="text-[#1C4942] underline font-medium hover:text-green-900"
              >
                Book Today!
              </a>
            </p>
          </div>
        </div>
      </section>

      
    </div>
  );
}

export default Services;
