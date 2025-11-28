import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import formimage from "../image/formiamge.jpg"
import image from '../image/dental/leftimage.webp';
import {
  Star,
  Award,
  Users,
  Calendar,
  ChevronRight,
  Heart,
  Shield,
  Sparkles,
} from "lucide-react";


// Main reusable component
function TreatmentPage({ pageData }) {
  const [hoveredTreatment, setHoveredTreatment] = useState(null);
  const [hoveredDoctor, setHoveredDoctor] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">

      <div className="bg-[#254D42] text-white py-20 px-4 rounded-3xl  md: mt-6 relative overflow-hidden animate-fadeInDown">
      {/* Left SVG decoration */}
      <div className="absolute top-8 left-8 opacity-20 hidden md:block">
        <svg width="100" height="100" fill="none" stroke="white" strokeWidth="1.5">
          <path d="M0,60 C20,40 40,80 60,60" />
          <path d="M10,80 C30,50 50,100 70,70" />
        </svg>
      </div>

      {/* Right SVG decoration */}
      <div className="absolute bottom-8 right-8 opacity-20 hidden md:block rotate-180">
        <svg width="100" height="100" fill="none" stroke="white" strokeWidth="1.5">
          <path d="M0,60 C20,40 40,80 60,60" />
          <path d="M10,80 C30,50 50,100 70,70" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="text-center relative z-10">
        <div
            className={`${
              isVisible ? "animate-fadeInUp" : "opacity-0"
            } text-white`}
          >
            <h1 className="text-5xl md:text-5xl font-bold mb-6">
              {pageData.hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              {pageData.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
              <button className="text-[#1C4942] bg-white  hover:bg-white/90 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
                {pageData.hero.buttonText}
              </button>
              </a>
            </div>
          </div>
        
      </div>
    </div>
      

      {/* Hero Section */}
      

      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-200 to-purple-200 rounded-full opacity-20"
          whileInView={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-60 right-20 w-24 h-24 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-full opacity-20"
          whileInView={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-40 left-1/3 w-20 h-20 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full opacity-20"
          whileInView={{
            x: [0, 120, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="min-h-screen flex flex-col lg:flex-row ">
        {/* Left - Static List */}
        <div className="lg:w-2/3 w-full p-4 bg-white shadow-xl  lg:sticky top-0 h-fit md: overflow-auto animate-fade-in">
          <h2 className="text-2xl font-bold mb-4">{pageData.sidebar.title}</h2>
          <ul className="space-y-2 font-medium">
            {pageData.sidebar.services.map((service, index) => (
                <a
            key={index}
            href={service.link}
            className=" px-6  cursor-pointer transform hover:scale-105 transition-all duration-300"
          >
              <li
               
                className="bg-gradient-to-r from-[#1C4942] to-[#008080] hover:from-[#1C4942] hover:to-[#1C4942] text-white px-12 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-xl"
              >
               
                 {service.im}
              </li></a>
            ))}
          </ul>
          <div className="relative rounded-3xl overflow-hidden shadow-lg">
            <img
              src={image} // Replace with your image
              alt="leftimage"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C4942] via-green-700/50 to-transparent"></div>
           
          </div>
        </div>

        {/* Right - Scrollable Cards */}
        <div className="md:w-full lg:2/3 w-full bg-white overflow-y-auto p-6 space-y-10 animate-slide-in">
          {/* Main Content Section */}
          <div className="w-full  flex items-center justify-center ">
            <div className="p-4 w-full flex flex-col items-center animate-fadeIn transition-all duration-1000 ease-in-out">
              <img
                src={pageData.content.mainImage}
                alt={pageData.content.alt}
                className="w-full  object-cover rounded-md  transform transition-transform duration-500 hover:scale-105"
              />
              <div className="mt-6  px-4 bg-white">
                <h1 className="text-2xl md:text-4xl font-bold text-[#1C4942] mb-2 animate-slideInUp">
                  {pageData.content.title}
                </h1>
                <p className="text-gray-600 text-base md:text-base leading-relaxed animate-fadeIn delay-200 pb-2">
                  {pageData.content.description}
                </p>
                <p className="text-gray-600 text-base md:text-base leading-relaxed animate-fadeIn delay-200 pb-2">
                  {pageData.content.description2}
                </p>
                <p className="text-gray-600 text-base md:text-base leading-relaxed animate-fadeIn delay-200">
                  {pageData.content.description3}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full  flex items-center p-0 ">
            <div className="pl-4 w-full flex flex-col items-center animate-fadeIn transition-all duration-1000 ease-in-out">
              
              <div className="mt-6   bg-white">
                <h1 className="text-2xl md:text-3xl font-bold text-[#1C4942]  animate-slideInUp">
                  {pageData.content.titles}
                </h1>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed animate-fadeIn delay-200">
                  {pageData.content.descriptions}
                  
                </p>
              </div>
            </div>
          </div>

          {/* Services Cards */}
          {pageData.content.services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-4 transform hover:scale-[1.02] transition duration-300"
            >
              
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-700 text-sm">{service.description} </p>
                <ul className="pl-3">
                  <li class="font-medium  text-gray-800 ">{service.a}</li>
                  <p class=" text-gray-800 text-sm">{service.e}</p>
                  <li class="font-medium  text-gray-800 " >{service.b}</li>
                  <li class=" text-gray-800 text-sm">{service.f}</li>
                  <li class="font-medium  text-gray-800 ">{service.c}</li>
                  <li class=" text-gray-800 text-sm">{service.g}</li>
                  <li class="font-medium  text-gray-800 ">{service.d}</li>
                  <li class=" text-gray-800 text-sm ">{service.h}</li>
                   <li class="font-medium  text-gray-800 ">{service.i}</li>
                  <li class=" text-gray-800 text-sm">{service.j}</li>
                   <li class="font-medium  text-gray-800 ">{service.k}</li>
                  <li class=" text-gray-800 text-sm">{service.l}</li>
                   <li class="font-medium  text-gray-800 ">{service.m}</li>
                  <li class=" text-gray-800 text-sm">{service.n}</li>
                </ul>
                
             
             
            </div>
          ))}

          {/* Image Gallery */}
          {pageData.content.gallery && (
            <div className="flex items-center justify-center p-6">
              <div className="flex flex-col md:flex-row gap-6 max-w-6xl w-full animate-fade-in">
                {pageData.content.gallery.map((image, index) => (
                  <div
                    key={index}
                    className="flex-1 bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-500 ease-in-out"
                  >
                    <img
                      src={image}
                      alt={`Gallery ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="w-full  flex items-center p-0 ">
            <div className="pl-4 w-full flex flex-col items-center animate-fadeIn transition-all duration-1000 ease-in-out">
              
              <div className="   bg-white">
                <h1 className="text-2xl md:text-4xl font-bold text-[#1C4942]  animate-slideInUp">
                  {pageData.content.title1}
                </h1>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed animate-fadeIn delay-200">
                  {pageData.content.description1}
                </p>
                 <ul>
                  <li class="font-medium  text-gray-800">{pageData.content.a}</li>
                  <li class=" text-gray-800 text-sm">{pageData.content.e}</li>
                  <li class="font-medium  text-gray-800" >{pageData.content.b}</li>
                  <li class=" text-gray-800 text-sm">{pageData.content.f}</li>
                  <li class="font-medium  text-gray-800">{pageData.content.c}</li>
                  <li class=" text-gray-800 text-sm">{pageData.content.g}</li>
                  <li class="font-medium  text-gray-800">{pageData.content.d}</li>
                  <li class=" text-gray-800 text-sm">{pageData.content.h}</li>
                  <li class="font-medium  text-gray-800">{pageData.content.i}</li>
                  <li class=" text-gray-800 text-sm">{pageData.content.j}</li>
                  <li class="font-medium  text-gray-800">{pageData.content.k}</li>
                  <li class=" text-gray-800 text-sm">{pageData.content.l}</li>
                  
                </ul>
                
              </div>
            </div>
          </div>


          <div className="w-full  flex items-center pt-0 ">
            <div className="pl-4 w-full flex flex-col items-center animate-fadeIn transition-all duration-1000 ease-in-out">
              
              <div className="   bg-white">
                <h1 className="text-2xl md:text-3xl font-bold text-[#1C4942]  animate-slideInUp">
                  {pageData.content.titleb}
                </h1>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed animate-fadeIn delay-200">
                  {pageData.content.descriptionb}
                  
                </p>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="md:w-2/2 w-full overflow-y-auto p-6 space-y-10 animate-slide-in">
            {pageData.content.features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 md:flex items-center gap-6 hover:shadow-lg transform hover:scale-[1.01] transition duration-300"
              >
                <img
                  src={feature.image}
                  alt={feature.alt}
                  className="w-full md:w-48 h-48 object-cover rounded-lg mb-4 md:mb-0"
                />
                <div>
                  <h3 className="text-xl font-bold text-[#1C4942] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#1C4942] text-sm">{feature.description}</p>
                  <ul>
                  <li class="text-medium  text-gray-800">{feature.a}</li>
                  <li class=" text-gray-800 text-sm">{feature.e}</li>
                  <li class="font-medium  text-gray-800" >{feature.b}</li>
                  <li class=" text-gray-800 text-sm">{feature.f}</li>
                  <li class="font-medium  text-gray-800">{feature.c}</li>
                  <li class=" text-gray-800 text-sm">{feature.g}</li>
                  <li class="font-medium text-gray-800">{feature.d}</li>
                  <li class=" text-gray-800 text-sm">{feature.h}</li>
                  <li class="font-medium text-gray-800">{feature.i}</li>
                  <li class=" text-gray-800 text-sm">{feature.j}</li>
                  <li class="font-medium text-gray-800">{feature.k}</li>
                  <li class=" text-gray-800 text-sm">{feature.l}</li>
                  
                </ul>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="text-center bg-white">
            <h1 className="text-2xl bg-white md:text-3xl font-bold text-[#1C4942] mb-2 animate-slideInUp">
              {pageData.faq.title}
            </h1>
            <p className="text-[#1C4942] bg-white text-base md:text-lg leading-relaxed animate-fadeIn delay-200">{pageData.faq.d}</p>
            <p className="text-[#1C4942] text-base md:text-lg leading-relaxed animate-fadeIn delay-200">{pageData.faq.e}</p>
            <p className="text-[#1C4942] text-base md:text-lg leading-relaxed animate-fadeIn delay-200">{pageData.faq.f}</p>
            <p className="text-[#1C4942] text-base md:text-lg leading-relaxed animate-fadeIn delay-200">{pageData.faq.g}</p>
          </div>

          <div className="flex items-center justify-center px-4">
            <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 gap-1 w-full max-w-6xl animate-fadeIn">
              {pageData.faq.questions.map((item, index) => (
                <div
                  key={index}
                  className="text-white p-5 rounded-lg bg-[#1C4942] hover:from-[#1C4942] hover:to-[#1C4942] shadow-md hover:shadow-lg transition duration-300"
                >
                  <button
                    onClick={() => toggle(index)}
                    className="text-left w-full  font-semibold text-lg focus:outline-none"
                  >
                    {item.question}
                  </button>
                  <div
                    className={`mt-2 overflow-hidden transition-all duration-500 ease-in-out ${
                      activeIndex === index
                        ? "max-h-40 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-sm">{item.answer}</p>
                    <p className="text-sm"></p>
                    <ul>
                      <li>{item.answers}</li>
                      <li>{item.answer1}</li>
                      <li>{item.answer2}</li>
                      <li>{item.answer3}</li>
                      <li>{item.answer4}</li>
                      <li>{item.answer5}</li>
                    </ul>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {pageData.stats.map((stat, i) => (
            <div
              key={i}
              className="text-center group transform hover:scale-110 transition-all duration-500"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#008080] to-[#1C4942] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform duration-300">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-2">
                {stat.value}
              </p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

       <div className="min-h-screen w-full flex flex-col lg:flex-row items-center justify-center p-6 lg: transition-all duration-500">
      {/* Left Image */}
      <div className="w-full lg:w-1/2 flex justify-center items-center mb-10 lg:mb-0">
        <img
          src={formimage} // 🖼️ Replace with your local image path or import
          alt="Skin Treatment"
          className="rounded-2xl w-full max-w-md shadow-xl animate-fade-in"
        />
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2 bg-white p-8 rounded-2xl shadow-2xl animate-slide-in">
        <h2 className="text-3xl font-bold text-green-900 mb-4">Get in touch with us</h2>
        <p className="text-gray-600 mb-8">
          Have questions or need assistance? Reach out to us for expert guidance and personalized care.
        </p>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </form>
      </div>
    </div>

      {/* Treatments Section */}
      

      {/* Doctors Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#1C4942] mb-4">
            {pageData.doctors.title}
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            {pageData.doctors.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pageData.doctors.items.map((doctor, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-500 border border-blue-100"
                onMouseEnter={() => setHoveredDoctor(index)}
                onMouseLeave={() => setHoveredDoctor(null)}
                style={{
                  transform:
                    hoveredDoctor === index
                      ? "rotateY(5deg) rotateX(-5deg)"
                      : "rotateY(0deg) rotateX(0deg)",
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="relative">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold">
                      {doctor.rating}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-2">
                    {doctor.specialty}
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    {doctor.credentials}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-800">
                        {doctor.experience}
                      </p>
                      <p className="text-xs text-gray-600">Experience</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-gray-800">
                        {doctor.patients}
                      </p>
                      <p className="text-xs text-gray-600">Patients</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Specialties:</p>
                    <div className="flex flex-wrap gap-1">
                      {doctor.specialties.map((specialty, i) => (
                        <span
                          key={i}
                          className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                        />
                      ))}
                      <span className="text-sm text-gray-600 ml-1">
                        ({doctor.reviews})
                      </span>
                    </div>
                    <Heart className="w-5 h-5 text-gray-400 hover:text-red-500 cursor-pointer transition-colors" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#1C4942] mb-4">
            {pageData.testimonials.title}
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            {pageData.testimonials.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pageData.testimonials.items.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg transform hover:scale-105 hover:rotate-1 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {testimonial.name}
                    </h4>
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-3">
                  "{testimonial.comment}"
                </p>
                <p className="text-blue-600 text-xs font-semibold">
                  {testimonial.treatment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#004242] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-blue-400">
                {pageData.footer.companyName}
              </h3>
              <p className="text-gray-300 mb-4">
                {pageData.footer.description}
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 cursor-pointer transition-colors">
                  <span className="text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 cursor-pointer transition-colors">
                  <span className="text-sm font-bold">t</span>
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 cursor-pointer transition-colors">
                  <span className="text-sm font-bold">i</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {pageData.footer.quickLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <ChevronRight className="w-3 h-3" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">
                Our Services
              </h3>
              <ul className="space-y-2">
                {pageData.footer.services.map((service) => (
                  <li key={service}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                    >
                      <ChevronRight className="w-3 h-3" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">
                Contact Info
              </h3>
              <div className="space-y-3 text-gray-300">
                <p>📍 {pageData.footer.contact.address}</p>
                <p>📞 {pageData.footer.contact.phone}</p>
                <p>✉️ {pageData.footer.contact.email}</p>
                <p>🕒 {pageData.footer.contact.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Add the default export
export default TreatmentPage;