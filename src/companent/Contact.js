import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";
import { MdEmail, MdLocalPhone } from "react-icons/md";
import { FaHeadset } from "react-icons/fa6";
import { Link } from 'react-router-dom';

function Contact() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  return (
    <div>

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
            
          >
            <h1 className="text-5xl md:text-5xl font-bold mb-6">
              Contact us
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Home/Contact Us
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              
            </div>
          </div>
        
      </div>
    </div>

      <div className="bg-pink-50 min-h-screen p-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* Left Side Image with Overlay */}
        <div className="relative animate-slideInLeft">
          <img
            src="https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/contact-us-image.jpg" // replace with your actual path
            alt="Doctor"
            className="rounded-lg shadow-lg w-full h-[450px] object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-4 text-white rounded-b-lg text-center">
            <p className="text-lg font-bold">Opening Hours</p>
            <p>10:00 AM to 10:00 PM</p>
            <p>{today}</p>
          </div>
        </div>

        {/* Right Side Contact Form */}
        <div className="bg-white p-8 rounded-lg shadow-lg animate-slideInRight">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Get in touch with us
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" className="input" />
            <input type="text" placeholder="Last Name" className="input" />
            <input
              type="email"
              placeholder="E-mail Address"
              className="input md:col-span-2"
            />
            <input
              type="text"
              placeholder="Phone No."
              className="input md:col-span-2"
            />
            <textarea
              placeholder="Write Message"
              rows="4"
              className="input md:col-span-2"
            ></textarea>
            <button className="bg-[#1C4942] hover:bg-green-800 text-white py-2 px-4 rounded transition md:col-span-2">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Contact Info */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 mt-12 text-white">
        <div className="bg-[#1C4942] p-6 rounded-lg text-center shadow-lg animate-fadeIn">
          <h3 className="font-bold text-lg mb-2">Phone</h3>
          <p>+971526089546</p>
          <p>042862006</p>
          <p>0566697878</p>
        </div>
        <div className="bg-[#1C4942] p-6 rounded-lg text-center shadow-lg animate-fadeIn delay-200">
          <h3 className="font-bold text-lg mb-2">Address</h3>
          <p>
            Jumeirah 1 ground floor,
            <br />
            Jumeirah Terrace Building, 395368, Dubai
          </p>
        </div>
        <div className="bg-[#1C4942] p-6 rounded-lg text-center shadow-lg animate-fadeIn delay-400">
          <h3 className="font-bold text-lg mb-2">Email</h3>
          <p>query@ramacarepolyclinic.com</p>
        </div>
      </div>

      {/* Google Map */}
      <div className="mt-12 max-w-6xl mx-auto shadow-lg rounded-lg overflow-hidden animate-slideInUp">
        <iframe
          title="Rama Care Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.123778132811!2d55.265560875369095!3d25.24198887767183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d1b9ecde355%3A0xa6eac703e9f2a6b7!2sRama%20Care%20Polyclinic!5e0!3m2!1sen!2sae!4v1691524156149!5m2!1sen!2sae"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>

    <footer className="bg-[#1C4942] text-white px-4 md:px-12 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Newsletter */}
        <div className="space-y-4">
          <img src="/logo.png" alt="RamaCare logo" className="h-12 w-auto animate-pulse" />
          <p className="text-sm font-medium">Sign Up To Our Newsletter For News, Offers And More.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 rounded-l-md text-black flex-1"
            />
            <button className="bg-white text-[#144734] p-2 px-4 rounded-r-md font-bold">→</button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Contact Us</h3>
          <div className="flex items-center space-x-2">
            <MdLocalPhone className="text-xl" />
            <span>For more information</span>
          </div>
          <p className="ml-7">0566597878</p>

          <div className="flex items-center space-x-2 mt-2">
            <FaHeadset className="text-xl" />
            <span>Emergency toll free no</span>
          </div>
          <p className="ml-7">042862006</p>
        </div>

        {/* Get In Touch */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Get In Touch</h3>
          <p>
            <span className="font-medium">Location</span><br />
            Jumeirah 1 ground floor, Jumeirah Terrace Building, 393558, Dubai
          </p>
          <p>
            <span className="font-medium">Email</span><br />
            query@ramacarepolyclinic.com
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Quick Link</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            
            <li><Link to="/services" className="hover:underline">Services</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
        <p className="mb-4 md:mb-0">Copyright © 2025 All Rights Reserved.</p>
        <div className="flex space-x-4">
          <a href="#" className="hover:scale-110 transition-transform"><FaTwitter /></a>
          <a href="#" className="hover:scale-110 transition-transform"><FaFacebookF /></a>
          <a href="#" className="hover:scale-110 transition-transform"><FaInstagram /></a>
          <a href="#" className="hover:scale-110 transition-transform"><FaLinkedinIn /></a>
          <a href="#" className="hover:scale-110 transition-transform"><FaYoutube /></a>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Contact