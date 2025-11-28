import React, { useState, useEffect } from "react";
import CompareImage from "react-compare-image";
import { motion, useAnimation } from "framer-motion";

import {
  User,
  Zap,
  Star,
  CheckCircle,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import { ChevronDown, ChevronUp } from "lucide-react";
import hero1 from '../image/hero1.png';
import hero2 from '../image/hero2.jpg';
import skin1 from '../image/skin1.jpg';
import skin12 from '../image/skin1.2.jpg';
import skin2 from '../image/skin2.jpg';
import skin22 from '../image/skin2.2.jpg';
import dermatology from '../image/image2.webp'
import dental from '../image/a.png';
import facial from '../image/laser2.jpg';
import ayureda from '../image/home5.jpg';

import phy from '../image/b.png'
import home1 from '../image/home1.jpg'
import home2 from '../image/home2.jpg';
import home3 from '../image/home3g.jpg';
import home4 from '../image/compressed_dental_image.jpeg';
import home5 from '../image/Anti-Aging Treatments.jpg';
import formimage from '../image/formiamge.jpg';

const faqs = [
  {
    question: "What services does Rama Care Polyclinic offer?",
    answer: "Rama Care Polyclinic is a multi-specialty health and wellness center in Dubai offering a wide range of services, including:",
    answer:"Dermatology and aesthetic treatments",
    answer:"Dental care (including veneers, braces, Snap-On Smile, and more)",
    answer:"Ayurvedic therapies and Panchakarma",
    answer:"Physiotherapy and rehabilitation",
    answer:"General physician consultations",
    answer:"Facial treatments, PRP therapy, body shaping, and more   We cater to all age groups with a focus on personalized, holistic, and affordable care.",
  },
  {
    question: "Where is Rama Care Polyclinic located?",
    answer: "We are conveniently located in Jumeirah 1, Dubai, providing easy access for residents and visitors. Our clinic is situated in a central area with excellent connectivity and ample parking options. Visit our Contact Us page for directions and location details.",
  },
  {
    question: "What makes Rama Care Polyclinic the best clinic in Dubai?",
    answer: "Rama Care stands out due to our:",
    answer: "Expert team of licensed professionals",
    answer: "Comprehensive range of medical and wellness services under one roof",
    answer: "Patient-first approach with personalized care plans",
    answer: "Use of modern technology and internationally approved techniques",
    answer: "Affordable pricing without compromising on quality",
    answer:"Whether it's aesthetic improvement or medical care, we focus on delivering real results with compassion.",
    answer:"Affordable pricing without compromising on quality",
  },
  {
    question: "Do you offer consultations for dermatology services?",
    answer: "Absolutely! We provide thorough dermatology consultations to understand your skin concerns, assess your condition, and recommend tailored treatment plans. From acne and pigmentation to anti-aging and rejuvenation, our experts ensure you receive the right guidance before starting any procedure",
  },
  {
    question: "Are your dental services suitable for all ages?",
    answer: "Yes, our dental department serves patients of all age groups—from children to seniors. We provide gentle pediatric care, preventive services, braces for teens, and restorative/cosmetic dentistry for adults. Our family-friendly approach ensures a comfortable experience for everyone.",
  },
  {
    question: "What types of Ayurvedic treatments do you provide?",
    answer: "Our Ayurvedic services are rooted in authentic Indian traditions and include:",
    answer: "Panchakarma detox",
    answer:"Herbal oil massages",
    answer:"Shirodhara",
    answer:"Ayurvedic weight management",
    answer:"Stress relief therapies",
    answer:"Lifestyle and diet guidance",
    answer:"We offer customized programs based on your dosha type, focusing on long-term wellness and balance of mind, body, and spirit.",

  },
  {
    question: "Do you offer consultations for dermatology services?",
    answer: "Yes, we offer comprehensive dermatology consultations and personalized skincare treatments.",
  },
  {
    question: "Do you offer consultations for dermatology services?",
    answer: "Yes, we offer comprehensive dermatology consultations and personalized skincare treatments.",
  },
  {
    question: "Do you offer consultations for dermatology services?",
    answer: "Yes, we offer comprehensive dermatology consultations and personalized skincare treatments.",
  },
  {
    question: "Do you offer consultations for dermatology services?",
    answer: "Yes, we offer comprehensive dermatology consultations and personalized skincare treatments.",
  },
  {
    question: "Do you offer consultations for dermatology services?",
    answer: "Yes, we offer comprehensive dermatology consultations and personalized skincare treatments.",
  },
  {
    question: "Do you offer consultations for dermatology services?",
    answer: "Yes, we offer comprehensive dermatology consultations and personalized skincare treatments.",
  },
];




const itemss = [
  {
    
    link:"/dental_clinic",
    text: "Dental",
    bg: dental,
  },
  {
    
    text: "Ayurveda",
    bg: ayureda,
    link:"/ayurveda",
  },
  {
    
    text: "Facial",
    bg: facial,
    link:"/facial",
  },
  {
    
    text: "Physiotherapy",
    bg: phy,
    link:"/physiotherapy",
  },
  
  {
    
    text: "Aesthetic Dermatology",
    bg: dermatology,
    link:"/aesthetic_dermatology",
  },
  
];

const MotionDiv = ({
  children,
  initial,
  whileInView,
  transition,
  whileHover,
  className,
  ...props
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const elementRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  const getTransform = () => {
    let transform = "";

    if (initial && whileInView) {
      if (!isVisible) {
        if (initial.x) transform += `translateX(${initial.x}px) `;
        if (initial.y) transform += `translateY(${initial.y}px) `;
        if (initial.rotateY) transform += `rotateY(${initial.rotateY}deg) `;
        if (initial.rotateX) transform += `rotateX(${initial.rotateX}deg) `;
        if (initial.scale) transform += `scale(${initial.scale}) `;
      }
    }

    if (whileHover && isHovered) {
      if (whileHover.rotateY) transform += `rotateY(${whileHover.rotateY}deg) `;
      if (whileHover.rotateX) transform += `rotateX(${whileHover.rotateX}deg) `;
      if (whileHover.scale) transform += `scale(${whileHover.scale}) `;
      if (whileHover.z) transform += `translateZ(${whileHover.z}px) `;
    }

    return transform;
  };

  const getOpacity = () => {
    if (initial && whileInView && !isVisible) {
      return initial.opacity !== undefined ? initial.opacity : 1;
    }
    return 1;
  };

  const duration = transition?.duration || 0.6;
  const delay = transition?.delay || 0;

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        transform: getTransform(),
        opacity: getOpacity(),
        transition: `all ${duration}s ease-out ${delay}s`,
        transformStyle: "preserve-3d",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </div>
  );
};

const MotionLi = ({
  children,
  initial,
  whileInView,
  transition,
  whileHover,
  className,
  ...props
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const elementRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  const getTransform = () => {
    let transform = "";

    if (initial && whileInView) {
      if (!isVisible) {
        if (initial.x) transform += `translateX(${initial.x}px) `;
        if (initial.y) transform += `translateY(${initial.y}px) `;
        if (initial.rotateY) transform += `rotateY(${initial.rotateY}deg) `;
        if (initial.scale) transform += `scale(${initial.scale}) `;
      }
    }

    if (whileHover && isHovered) {
      if (whileHover.x) transform += `translateX(${whileHover.x}px) `;
      if (whileHover.y) transform += `translateY(${whileHover.y}px) `;
      if (whileHover.scale) transform += `scale(${whileHover.scale}) `;
      if (whileHover.rotateY) transform += `rotateY(${whileHover.rotateY}deg) `;
    }

    return transform;
  };

  const getOpacity = () => {
    if (initial && whileInView && !isVisible) {
      return initial.opacity !== undefined ? initial.opacity : 1;
    }
    return 1;
  };

  const duration = transition?.duration || 0.6;
  const delay = transition?.delay || 0;

  return (
    <li
      ref={elementRef}
      className={className}
      style={{
        transform: getTransform(),
        opacity: getOpacity(),
        transition: `all ${duration}s ease-out ${delay}s`,
        transformStyle: "preserve-3d",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </li>
  );
};

const MotionImg = ({
  src,
  alt,
  className,
  initial,
  whileInView,
  transition,
  whileHover,
  ...props
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const elementRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  const getTransform = () => {
    let transform = "";

    if (initial && whileInView) {
      if (!isVisible) {
        if (initial.scale) transform += `scale(${initial.scale}) `;
        if (initial.rotateY) transform += `rotateY(${initial.rotateY}deg) `;
        if (initial.x) transform += `translateX(${initial.x}px) `;
      }
    }

    if (whileHover && isHovered) {
      if (whileHover.scale) transform += `scale(${whileHover.scale}) `;
      if (whileHover.rotateY) transform += `rotateY(${whileHover.rotateY}deg) `;
      if (whileHover.rotateX) transform += `rotateX(${whileHover.rotateX}deg) `;
    }

    return transform;
  };

  const getOpacity = () => {
    if (initial && whileInView && !isVisible) {
      return initial.opacity !== undefined ? initial.opacity : 1;
    }
    return 1;
  };

  const duration = transition?.duration || 0.6;
  const delay = transition?.delay || 0;

  return (
    <img
      ref={elementRef}
      src={src}
      alt={alt}
      className={className}
      style={{
        transform: getTransform(),
        opacity: getOpacity(),
        transition: `all ${duration}s ease-out ${delay}s`,
        transformStyle: "preserve-3d",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    />
  );
};

const MotionSpan = ({
  children,
  initial,
  whileInView,
  transition,
  whileHover,
  className,
  ...props
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);
  const elementRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  const getTransform = () => {
    let transform = "";

    if (whileHover && isHovered) {
      if (whileHover.scale) transform += `scale(${whileHover.scale}) `;
      if (whileHover.rotateY) transform += `rotateY(${whileHover.rotateY}deg) `;
    }

    return transform;
  };

  const duration = transition?.duration || 0.6;

  return (
    <span
      ref={elementRef}
      className={className}
      style={{
        transform: getTransform(),
        transition: `all ${duration}s ease-out`,
        transformStyle: "preserve-3d",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </span>
  );
};

const MotionH2 = ({
  children,
  initial,
  whileInView,
  transition,
  className,
  ...props
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const elementRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  const getTransform = () => {
    let transform = "";

    if (initial && whileInView) {
      if (!isVisible) {
        if (initial.y) transform += `translateY(${initial.y}px) `;
      }
    }

    return transform;
  };

  const getOpacity = () => {
    if (initial && whileInView && !isVisible) {
      return initial.opacity !== undefined ? initial.opacity : 1;
    }
    return 1;
  };

  const duration = transition?.duration || 0.6;
  const delay = transition?.delay || 0;

  return (
    <h2
      ref={elementRef}
      className={className}
      style={{
        transform: getTransform(),
        opacity: getOpacity(),
        transition: `all ${duration}s ease-out ${delay}s`,
      }}
      {...props}
    >
      {children}
    </h2>
  );
};

const services = [
  "General Checkup",
  "Pediatrics",
  "Cardiology",
  "Dermatology",
  "Orthopedics",
  "Mental Health",
  "Vaccinations",
  "Lab Testing",
];

function Home() {

  const [openIndex, setOpenIndex] = useState(null);
  
    const toggle = (index) => {
      setOpenIndex(openIndex === index ? null : index);
    };

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const controls = useAnimation();

  const [hoveredImage, setHoveredImage] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const doctor = [
  {
    title: "Dermal Fillers",
    description: "From preventive care to specialized treatments, our wide range.",
    image: "https://ramacarepolyclinic.ae/wp-content/uploads/2025/06/ec3993ea-4b38-4146-8e1d-f538886be204.jpg.webp", // replace with your image path
    icon: "/icons/box.svg",     // replace with your icon path
    link:"/doct",
  },
  {
    title: "Chemical Peels",
    description: "From preventive care to specialized treatments, our wide range.",
    image: "https://ramacarepolyclinic.ae/wp-content/uploads/2025/06/d3042c0d-bcad-44c3-81b2-76c70e75cf1e.jpg.webp",
    icon: "/icons/globe.svg",
    link:"/doct",
  },
  {
    title: "Acne Treatment",
    description: "From preventive care to specialized treatments, our wide range.",
    image: "https://ramacarepolyclinic.ae/wp-content/uploads/2025/06/2df5863e-52b1-4e50-8e52-34e73770327c.jpg.webp",
    icon: "/icons/box.svg",
    link:"/doct",
  },
   {
    title: "Dermal Fillers",
    description: "From preventive care to specialized treatments, our wide range.",
    image: "https://ramacarepolyclinic.ae/wp-content/uploads/2025/06/b44afdda-70d0-4b35-98f0-007c0c7e8ec6.jpg.webp", // replace with your image path
    icon: "/icons/box.svg",  
    link:"/doct",   // replace with your icon path
  },
  
];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      controls.start("visible");
    }, 500);
    return () => clearTimeout(timer);
  }, [controls]);

  const doctors = [
    {
      name: "Dr. Sarah Collins",
      specialty: "Laser Skin Therapy",
      experience: "10+ years",
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
    },
    {
      name: "Dr. Michael Tan",
      specialty: "Hair Laser Removal",
      experience: "8+ years",
      rating: 4.8,
      image:
        "https://ramacarepolyclinic.ae/wp-content/uploads/2025/06/2df5863e-52b1-4e50-8e52-34e73770327c.jpg.webp",
    },
    {
      name: "Dr. Emily Chen",
      specialty: "Aesthetic Laser Treatments",
      experience: "12+ years",
      rating: 5.0,
      image:
        "https://ramacarepolyclinic.ae/wp-content/uploads/2025/06/b44afdda-70d0-4b35-98f0-007c0c7e8ec6.jpg.webp",
    },
  ];

  

  const testimonials = [
    {
      name: "Jessica M.",
      treatment: "Skin Rejuvenation",
      text: "Amazing results! My skin looks 10 years younger after just 3 sessions.",
      rating: 5,
    },
    {
      name: "David R.",
      treatment: "Hair Removal",
      text: "Finally found a permanent solution. Professional staff and great results!",
      rating: 5,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  
    
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    time: "",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(formData, null, 2));
  };

  return (
    <div className="min-h-screen w-full bg-gray-50">
      

      {/* Hero Section */}
      <div className="bg-white  flex flex-col items-center ">
        {/* Main Card */}
        <div className="bg-[#1C4942] text-white items-center w-full max-w-7xl rounded-2xl  md:pl-12 grid md:grid-cols-2 items-center  shadow-lg">
          {/* Left Text Section */}
          <div className="space-y-6 mb-6 p-6 animate-fadeInLeft">
            <h1 className="text-3xl md:text-4xl font-semibold leading-snug">
              Trusted Polyclinic in Dubai for Complete Care 
              
            </h1>
            <p className="text-base text-gray-200 pb-2">
               Rama Care Polyclinic offers expert medical services including
              general medicine, dermatology, dental care, Ayurveda, and
              physiotherapy—all in one place. With experienced doctors and
              modern facilities, we provide personalized care you can trust.
            </p>
            <a href="/services" >
            <button  className="bg-white text-[#1C4942] px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition">
              View Our Services →
            </button></a>

            {/* Review Section */}
            <div className="flex items-center gap-4 pt-4">
              <img
                src={hero2} // Replace with your own image
                alt="Review"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium">
                  Your Health, Our Mission — All-in-One Care Under One Roof.
                </p>
                <p className="text-xs text-yellow-300 mt-1">⭐ 5.0</p>
              </div>
            </div>
          </div>

          {/* Right Image + Rotating Circle */}
          <div className="relative h-full flex items-end justify-center">
            <img
              src={hero1}
              alt="Model"
              className="h-full object-contain z-10"
            />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-spin-slow">
              <img
                src="https://ramacarepolyclinic.ae/wp-content/uploads/2025/03/hero-circle-text.png"
                alt="Rotating Text"
                className="w-40 h-40"
              />
            </div>
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className="max-w-6xl w-full mt-8 grid md:grid-cols-3 gap-6 text-center text-sm text-gray-800">
          <div>
            <p className="font-medium">📩 Contact Us</p>
            <p>Email: query@ramacarepolyclinic.com</p>
            <p>Phone: +971566597878</p>
          </div>
          <div>
            <p className="font-medium">📍 Our Location</p>
            <p>
              Jumeirah 1 ground floor, <br />
              Jumeirah Terrace Building, 395368, Dubai
            </p>
          </div>
          <div>
            <p className="font-medium">🕒 Working Hours</p>
            <p>Monday - Sunday : 10:00 AM to 10:00 PM</p>
          </div>
        </div>
      </div>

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

      <div className="relative z-10 px-4 py-10 md:px-16 lg:px-24">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
        >
          <motion.h1
            className="text-2xl text-[#1C4942] md:text-4xl lg:text-2x1 font-bold mb-6 "
            variants={itemVariants}
          >
            RamaCare Polyclinic – Your Trusted Choice as the Best Polyclinic in
            Dubai
          </motion.h1>

          <div className="min-h-screen flex flex-col lg:flex-row ">
            {/* Left - Static List */}
            <div className="lg:w-1/2 w-full p-6 bg-white shadow-xl lg:sticky top-0 h-fit md: overflow-auto animate-fade-in">
              <div className="w-full lg:w-full flex-shrink-0">
                <img
                  src={home1}
                  alt="RamaCare Polyclinic"
                  className="w-full h-auto object-cover rounded-xl shadow-lg 
                     transform transition-transform duration-300 hover:scale-105"
                />
              </div>
            </div>

            {/* Right - Scrollable Cards */}
            <div className="lg:w-1/2 w-full bg-white overflow-y-auto  space-y-10 animate-slide-in">
              <div className="w-full  flex items-center justify-center p-4">
                <div
                  className=" p-4 w-full text-left flex-col  
                   animate-fadeIn transition-all duration-1000 ease-in-out"
                >
                  {/* Text Container */}
                  <div className="w-full lg:w-full text-base ">
                    <div className="space-y-6 text-base">
                      <p className="text-gray-700  text-sm sm:text-base lg:text-base text-base leading-relaxed">
                        Welcome to RamaCare Polyclinic, your trusted polyclinic
                        in Dubai, located conveniently in Jumeirah 1. We are
                        proud to be recognized as one of the best clinics in
                        Dubai, offering high-quality, affordable, and
                        compassionate healthcare tailored to meet your unique
                        needs.
                      </p>

                      <p className="text-gray-700 text-base text-sm sm:text-base lg:text-base leading-relaxed">
                        At RamaCare, we believe in a patient-first approach. Our
                        experienced medical team uses the latest technology and
                        evidence-based methods to ensure accurate diagnoses and
                        effective treatments. From routine health checkups to
                        ongoing wellness care, we are here to guide you through
                        every stage of your health journey.
                      </p>

                      <p className="text-gray-700  text-sm sm:text-base lg:text-base leading-relaxed">
                        Whether you need expert support in dermatology,
                        Ayurveda, physiotherapy, general medicine, or facial
                        treatments, our expert team is here to provide
                        personalized care in a comfortable, caring environment.
                        We aim to treat not just the symptoms, but the root
                        causes of your health concerns—helping you feel better,
                        faster.
                      </p>

                      <p className="text-gray-700 text-sm sm:text-base lg:text-base leading-relaxed">
                        If you're searching for a polyclinic near me, look no
                        further. RamaCare combines medical excellence with
                        modern facilities to deliver the care you can trust. Our
                        clinic in Dubai is not only well-equipped but also known
                        for its warm, welcoming atmosphere and patient-centered
                        philosophy.
                      </p>

                      <p className="text-gray-700 text-sm sm:text-base lg:text-base leading-relaxed">
                        Thousands of patients across Dubai have made RamaCare
                        their first choice for medical care. As a top-rated
                        clinic in Jumeirah 1, we are committed to preventive
                        healthcare, early detection, and personalized treatment
                        plans that prioritize your well-being.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Scrollable Content */}
              <div className="md:w-2/2 w-full overflow-y-auto   animate-slide-in"></div>
            </div>
          </div>

          <motion.div
            className="flex flex-col sm:flex-row justify-center"
            variants={itemVariants}
          ></motion.div>
        </motion.div>

        

        <div className="  py-10 overflow-hidden">
          <div className="container mx-auto px-4 mb-8">
            <h1 className="text-3xl  md:text-4x1 lg:text-4xl font-bold text-center text-[#1C4942] mb-12 bg-gradient-to-r from-[#1C4942] bg-clip-text ">
              Popular Medical Services at RamaCare Polyclinic Dubai
            </h1>
            <p className="text-gray-600 text-base md:text-base leading-relaxed animate-fadeIn delay-200">
              At RamaCare Polyclinic, we are committed to delivering exceptional
              healthcare through a patient-focused and integrated approach. As a
              leading polyclinic in Dubai, we stand out for our combination of
              modern medical science and traditional healing methods. Our expert
              team specializes in Dermatology, Ayurveda, Dental Care, and
              Physiotherapy — making us a trusted destination for complete
              family healthcare.
            </p>
            <p className="text-gray-600 text-base md:text-base leading-relaxed animate-fadeIn delay-200">
              With a strong reputation for quality, compassion, and results,
              RamaCare is the smart choice for anyone seeking a reliable
              polyclinic Dubai option for advanced and personalized treatments.
            </p>
          </div>

          {/* Moving cards container */}
          <div className="relative overflow-hidden">
            <div className="flex animate-slide gap-6 hover:[animation-play-state:paused]">
              {/* Duplicate items for seamless loop */}
              {[...itemss, ...itemss].map((item, index) => (
                <a
            key={index}
            href={item.link}
            
          >
                <div
                  key={`${item.id}-${index}`}
                  className="group relative flex-shrink-0 w-80 sm:w-96 lg:w-80 h-64 sm:h-72 lg:h-64 rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-75 hover:scale-105 hover:shadow-[#1C4942] bg-[#1C4942] backdrop-[#1C4942]-sm"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url(${item.bg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {/* Animated overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Text overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-white font-bold text-lg sm:text-xl drop-shadow-lg">
                      {item.text}
                    </div>
                    <p className="text-white sm:text-xl drop-shadow-lg">
                      {item.text}
                    </p>
                  </div>

                  {/* Bottom gradient overlay for better visibility */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#1C4942] to-transparent"></div>

                  {/* Card number indicator */}
                  <div className="absolute bottom-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-sm group-hover:bg-purple-500/60 transition-colors duration-300">
                    {item.id}
                  </div>

                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-[#1C4942] from-[#1C4942]-500/20 to-[#1C4942]-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div></a>
              ))}
            </div>
          </div>

          <style jsx>{`
            @keyframes slide {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-120%);
              }
            }

           

            .animate-slide {
              animation: slide 50s linear infinite;
            }

           

            @media (max-width: 640px) {
              .animate-slide {
                animation: slide 20s linear infinite;
              }
              .animate-slide-reverse {
                animation: slideReverse 20s linear infinite;
              }
            }

            @media (min-width: 1024px) {
              .animate-slide {
                animation: slide 10s linear infinite;
              }
              .animate-slide-reverse {
                animation: slideReverse 30s linear infinite;
              }
            }
          `}</style>
        </div>

        <div className=" py-12 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Animated Title */}
            <div className="text-center mb-12 overflow-hidden">
              <h1
                className={`text-3xl text-[#1C4942] md:text-3xl lg:text-4xl font-bold mb-6 transform transition-all duration-1000 ease-out ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                Why Choose Rama Care Polyclinic for Dermatology in Dubai?
              </h1>
            </div>

            {/* {} */}

            <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
              {/* Left side: Content with staggered animations */}
              <div className="lg:w-1/2 space-y-3">
                <div
                  className={`transform transition-all duration-1000 delay-300 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  <p className="text-base leading-relaxed">
                    When it comes to trusted and effective aesthetic dermatology
                    in Dubai, Rama Care Polyclinic stands out as a center of
                    excellence. We are not just a beauty clinic in Dubai—we are
                    your partners in skin wellness, committed to delivering
                    results that go more than skin deep.
                  </p>
                </div>

                <div
                  className={`transform transition-all duration-1000 delay-500 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  <h3 className="text-2xl font-bold text-[#1C4942] ">
                    Tailored Dermatology with a Human Touch
                  </h3>
                  <p className="text-base leading-relaxed">
                    Every person's skin tells a different story, and we treat
                    each one with the care it deserves. Our team of highly
                    qualified dermatologists takes a patient-first approach,
                    customizing every treatment plan to your skin's unique
                    needs. Whether you want to fight signs of aging, treat acne,
                    reduce pigmentation, or simply maintain a healthy glow,
                    we're here to help you achieve visible, lasting results.
                  </p>
                </div>

                <div
                  className={`transform transition-all duration-1000 delay-700 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  <h3 className="text-2xl font-bold text-[#1C4942] ">
                    Your Complete Skin Care Destination in Dubai
                  </h3>
                  <p className="text-base leading-relaxed">
                    As a full-service dermatology clinic in Dubai, we offer a
                    comprehensive range of skin solutions—from advanced laser
                    treatments and facials to medical skin therapies. Every
                    procedure at Rama Care Polyclinic is performed using
                    state-of-the-art equipment in a hygienic, comfortable, and
                    welcoming environment.
                  </p>
                </div>

                <div
                  className={`transform transition-all duration-1000 delay-900 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  <h3 className="text-2xl font-bold text-[#1C4942] ">
                    Excellence You Can See and Feel
                  </h3>
                  <p className="text-base leading-relaxed">
                    Our reputation as a top aesthetic clinic in Dubai is built
                    on trust, results, and patient satisfaction. What makes us
                    different is our ability to combine clinical expertise with
                    luxury-level care—so your journey to flawless, radiant skin
                    is as smooth as your results.
                  </p>
                </div>
              </div>

              {/* Right side: 3D Image with enhanced effects */}
              <div className="lg:w-1/2 relative">
                <div
                  className={`transform transition-all duration-1000 delay-1100 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "translate-x-10 opacity-0"
                  }`}
                >
                  {/* 3D Container */}
                  <div className="relative group perspective-1000">
                    {/* Main image container with 3D effect */}
                    <div className="relative transform-gpu transition-all duration-500 ease-out group-hover:scale-105 group-hover:rotate-y-5 group-hover:rotate-x-2">
                      <img
                        src={home2}
                        alt="Rama Care Polyclinic Dermatology Excellence"
                        className="w-full h-auto rounded-lg shadow-2xl group-hover:shadow-3xl transition-shadow duration-500"
                        style={{
                          transform: "translateZ(20px)",
                        }}
                      />

                      {/* Overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white opacity-10 rounded-lg pointer-events-none"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <style jsx>{`
            .perspective-1000 {
              perspective: 1000px;
            }
            .rotate-y-5 {
              transform: rotateY(5deg);
            }
            .rotate-x-2 {
              transform: rotateX(2deg);
            }
            .shadow-3xl {
              box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
            }
          `}</style>
        </div>

        <div className="min-h-screen flex flex-col lg:flex-row gap-6 ">
          {/* Left - Static List */}
          <div className="lg:w-1/2 w-full p-6 bg-white shadow-xl lg:sticky top-0 h-fit md: overflow-auto animate-fade-in">
            <div className="w-full lg:w-full flex-shrink-0">
              <motion.div
                className="relative order-2 lg:order-1"
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl lg:rounded-3xl blur-lg opacity-20 transform rotate-3"></div>
                <img
                  src={home4}
                  alt="Rama Care Polyclinic Dermatology Excellence"
                  className="w-full h-auto rounded-lg shadow-2xl group-hover:shadow-3xl transition-shadow duration-500"
                  style={{
                    transform: "translateZ(20px)",
                  }}
                />
                <motion.div
                  className="absolute top-2 right-2 lg:top-4 lg:right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 lg:p-3 shadow-lg"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <img
                    src={home5}
                    alt="Laser Equipment"
                    className="w-4 h-4 lg:w-6 lg:h-6 rounded-full object-cover"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Right - Scrollable Cards */}
          <div className="lg:w-1/2 w-full bg-white overflow-y-auto   animate-slide-in">
            <div className="w-full  flex items-center justify-center p-4">
              <div
                className=" p-4 w-full flex flex-col items-center 
                   animate-fadeIn transition-all duration-1000 ease-in-out"
              >
                {/* Text Container */}
                <motion.div
                  className="space-y-4 lg:space-y-6 order-1 lg:order-2"
                  initial={{ x: 100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <h2 className="text-2xl text-[#1C4942] sm:text-3xl lg:text-2xl font-bold mb-4 lg:mb-6">
                    Transform Your Smile with Expert Dental Care in Dubai
                  </h2>
                  <p className="text-base leading-relaxed">
                    At Rama Care Polyclinic, we’re committed to enhancing your
                    oral health with compassionate, high-quality dental care.
                    Recognized as one of the best dental clinics in Dubai, our
                    experienced dental professionals offer personalized
                    treatments designed to protect, restore, and perfect your
                    smile.
                  </p>
                  <p className="text-base leading-relaxed">
                    Whether it’s a routine cleaning or a complete smile
                    makeover, we guide you through every step with transparency,
                    comfort, and care. Our dental process focuses on long-term
                    results and patient satisfaction.
                  </p>
                  <h2 className="text-2xl sm:text-3xl lg:text-lg font-bold text-gray-900 mb-4 lg:mb-6">
                    Transform Your Smile with Expert Dental Care in Dubai
                  </h2>

                  <div className="space-y-3 text-base lg:space-y-4">
                    {[
                      "Snap-On Smile – A quick and non-invasive way to transform your smile instantly",
                      "Root Canal Treatment – Save damaged teeth with pain-free, precise care.",
                      "Veneers – Achieve a flawless, natural-looking smile with custom-made veneers",
                      "Gum Treatment – Treat gum disease early to preserve your teeth and oral health.",
                      "Teeth Bleaching – Brighten your smile with safe and professional whitening.",
                      "Crown & Bridge – Restore the function and look of missing or damaged teeth.",
                      "Scaling and Polishing – Deep cleaning for healthier gums and fresher breath.",
                      "Braces (Metal & Ceramic) – Straighten teeth with personalized orthodontic solutions.",
                    ].map((feature, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                      >
                        <CheckCircle className="text-green-500 text-lg lg:text-xl flex-shrink-0" />
                        <span className="text-gray-700 text-base lg:text-lg">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                  <p>
                    Your smile deserves the best. Trust Rama Care Polyclinic for
                    advanced dentistry in Dubai—where your comfort and
                    confidence come first.
                  </p>
                </motion.div>
              </div>
            </div>

            {/* Right - Scrollable Content */}
            <div className="md:w-2/2 w-full overflow-y-auto p-6 space-y-10 animate-slide-in"></div>
          </div>
        </div>

        {/* Treatments Section */}

        <div className=" py-12 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Animated Title */}
            <motion.div
              className="mb-6"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <div className="   overflow-hidden">
                <div className="container mx-auto  ">
                  <motion.h2
                    className="text-4xl md:text-5x1 font-bold text-center text-[#1C4942] mb-3 bg-gradient-to-r from-[#1C4942] bg-clip-text "
                    variants={itemVariants}
                  >
                    Experience Expert Physiotherapy Care in Dubai
                  </motion.h2>
                  <p className="text-gray-600 text-base md:text-base leading-relaxed animate-fadeIn delay-200 ">
                    At Rama Care Polyclinic, we take pride in delivering
                    exceptional physiotherapy services in Dubai, designed to
                    support your recovery, restore mobility, and improve your
                    quality of life. If you’re searching for trusted
                    “physiotherapy near me,” our conveniently located clinic in
                    Jumeirah 1 is your go-to destination for advanced,
                    personalized physical rehabilitation.
                  </p>
                  <p className="text-gray-600 text-base md:text-base leading-relaxed animate-fadeIn delay-200 p-3">
                    Our approach combines clinical expertise, compassion, and
                    cutting-edge techniques to help you heal effectively—whether
                    you're recovering from an injury, managing chronic pain, or
                    aiming to boost your physical performance.
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="flex flex-col lg:flex-row  lg:">
              {/* Left side: Content with staggered animations */}
              <div className="lg:w-1/2 ">
                <div
                  className={`transform transition-all duration-1000 delay-300 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                ></div>

                <div
                  className={`transform transition-all duration-1000 delay-500 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  <h3 className="text-2xl font-bold ">
                    Step 1: Personalized Assessment & Consultation
                  </h3>
                  <p className="text-base leading-relaxed">
                    Your physiotherapy journey begins with a one-on-one
                    consultation with our experienced physiotherapist. During
                    this session, we conduct a comprehensive assessment of your
                    condition, medical history, posture, joint function, and
                    mobility. This deep understanding allows us to identify the
                    root cause of your discomfort and develop a focused recovery
                    roadmap.
                  </p>
                </div>

                <div
                  className={`transform transition-all duration-1000 delay-700 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  <h3 className="text-2xl font-bold ">
                    Step 2: Customized Physiotherapy Treatment Plan
                  </h3>
                  <p className="text-base leading-relaxed">
                    After your initial evaluation, we craft a tailored treatment
                    plan just for you. Each session may include a mix of:
                  </p>
                  <ol>
                    <li>
                      <b>1 Targeted therapeutic exercises</b> to improve
                      strength, posture, and flexibility
                    </li>
                    <li>
                      <b>2 Manual therapy</b> for pain relief, muscle
                      relaxation, and joint mobilization
                    </li>
                    <li>
                      <b>3 Modern modalities</b> like ultrasound therapy,
                      electrotherapy, heat/cold packs, and dry needling
                    </li>
                    <li>
                      <b>4 Postural and ergonomic advice</b> to prevent future
                      injuries
                    </li>
                    <li>
                      <b>5 At-home routines</b> to reinforce progress between
                      sessions
                    </li>
                  </ol>
                  <p className="text-base leading-relaxed">
                    Every step is supervised by our expert physiotherapists to
                    ensure safety, comfort, and confidence throughout your
                    treatment. Sessions typically last 30–60 minutes depending
                    on your needs.
                  </p>
                </div>

                <div
                  className={`transform transition-all duration-1000 delay-900 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                >
                  <h3 className="text-2xl font-bold ">
                    Step 3: Ongoing Support & Progress Monitoring
                  </h3>
                  <p className="text-base leading-relaxed">
                    Recovery doesn’t stop at treatment—it evolves. Our team
                    regularly evaluates your improvement in pain levels,
                    mobility, muscle strength, and daily functionality. Based on
                    your progress, we’ll adjust your plan to keep you on track
                    toward a full recovery.
                  </p>
                  <p className="text-base leading-relaxed">
                    Even after your sessions are complete, we’re here to support
                    your long-term well-being. Whether it’s maintenance
                    exercises, lifestyle adjustments, or advanced follow-up
                    care, we’re with you every step of the way.
                  </p>
                </div>
              </div>

              {/* Right side: 3D Image with enhanced effects */}
              <div className="lg:w-1/2 relative">
                <div
                  className={`transform transition-all duration-1000 delay-1100 ease-out ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "translate-x-10 opacity-0"
                  }`}
                >
                  {/* 3D Container */}
                  <div className="relative group perspective-1000">
                    {/* Main image container with 3D effect */}
                    <div className="relative transform-gpu transition-all duration-500 ease-out group-hover:scale-105 group-hover:rotate-y-5 group-hover:rotate-x-2">
                      <img
                        src={home5}
                        alt="Rama Care Polyclinic Dermatology Excellence"
                        className="w-full h-auto rounded-lg shadow-2xl group-hover:shadow-3xl transition-shadow duration-500"
                        style={{
                          transform: "translateZ(20px)",
                        }}
                      />

                      {/* Overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white opacity-10 rounded-lg pointer-events-none"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <style jsx>{`
            .perspective-1000 {
              perspective: 1000px;
            }
            .rotate-y-5 {
              transform: rotateY(5deg);
            }
            .rotate-x-2 {
              transform: rotateX(2deg);
            }
            .shadow-3xl {
              box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
            }
          `}</style>
        </div>

        <section className="bg-[#1D4C41] text-white py-12 px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-6"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <div className="   overflow-hidden">
              <div className="container mx-auto  ">
                <motion.h2
                  className="text-4xl md:text-5x1 font-bold text-center text-white mb-3 bg-gradient-to-r from-white bg-clip-text "
                  variants={itemVariants}
                >
                  Why Choose Rama Care Polyclinic: Comprehensive Wellness at
                  Every Step
                </motion.h2>
                <p className="text-white/90 text-base md:text-lg leading-relaxed animate-fadeIn delay-200 ">
                  At Rama Care Polyclinic, we’re committed to delivering
                  exceptional care with visible results. Whether you're seeking
                  dental expertise, skin rejuvenation, or holistic wellness, our
                  skilled team is here to support you at every stage of your
                  health journey. Discover our wide range of services designed
                  to keep you feeling and looking your best.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            {/* Left Column */}
            <div className="space-y-8 order-2 lg:order-1">
              <div>
                <h2 className="text-xl font-semibold">
                  Complete Dental Solutions in Dubai
                </h2>
                <p className="mt-2 text-sm text-white/90">
                  Protect and enhance your smile with our full-spectrum dental
                  services. From preventive cleanings and cavity fillings to
                  root canal treatments, crowns, extractions, and smile
                  makeovers, our dental specialists in Dubai offer personalized,
                  gentle care to improve both oral health and appearance.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Expert Facial Treatments for Radiant Skin
                </h2>
                <p className="mt-2 text-sm text-white/90">
                  Reveal your skin’s natural glow with our customized facial
                  treatments. Designed to exfoliate, hydrate, and rejuvenate,
                  our facials target common skin concerns such as acne, fine
                  lines, dullness, and uneven tone—leaving your complexion
                  visibly brighter and healthier.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Authentic Ayurvedic Therapies in Dubai
                </h2>
                <p className="mt-2 text-sm text-white/90">
                  Embrace holistic wellness through our authentic Ayurvedic
                  treatments. Using time-tested herbal remedies, therapeutic
                  massage, detoxification therapies, and lifestyle guidance, our
                  Ayurvedic experts help restore harmony between mind, body, and
                  spirit—naturally and effectively.
                </p>
              </div>
            </div>

            {/* Center Image */}
            <div className="flex justify-center order-1 lg:order-2">
              <div className="bg-[#2E6A5A]  rounded-full">
                <img
                  src={home3}
                  alt="Smiling Woman"
                  className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-80 object-cover rounded-full"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8 order-3">
              <div>
                <h2 className="text-xl font-semibold">
                  General Physician Services You Can Trust
                </h2>
                <p className="mt-2 text-sm text-white/90">
                  Our experienced general physicians offer comprehensive medical
                  care for individuals and families. From routine health
                  checkups and diagnosis of common ailments to chronic disease
                  management, we provide compassionate and customized care for
                  your everyday health needs.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Physiotherapy for Pain Relief & Mobility
                </h2>
                <p className="mt-2 text-sm text-white/90">
                  Restore movement, relieve pain, and regain strength with our
                  expert physiotherapy services in Dubai. Whether you're
                  recovering from an injury, surgery, or managing a chronic
                  condition, we design tailored physiotherapy plans that include
                  exercises, manual therapy, and rehabilitation techniques.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  Aesthetic Dermatology for Youthful Skin
                </h2>
                <p className="mt-2 text-sm text-white/90">
                  Experience the best in aesthetic skin care with our advanced
                  dermatology services. We specialize in treating acne scars,
                  pigmentation, wrinkles, and signs of aging through treatments
                  like chemical peels, Botox, fillers, laser therapy, and PRP.
                  Rediscover your skin’s youthful glow with confidence.
                </p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold">The Rama Care Promise</h2>
            <p className="mt-2 text-sm text-white/90">
              We combine cutting-edge treatments, personalized care, and
              holistic wellness under one roof to help you feel confident and
              healthy. From your first consultation to your final result, we
              ensure you receive the highest standard of service—because your
              health and beauty deserve nothing less.
            </p>
            <p className="mt-2 text-sm text-white/90">
              Book your appointment today and experience the difference at Rama
              Care Polyclinic – your trusted destination for comprehensive,
              affordable care in Dubai.
            </p>
          </div>
        </section>


        <section className="bg-white py-12 px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-10">
          <p className="text-green-900 text-sm font-medium tracking-wide">
            ●● Our Result
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-green-950 mt-2">
            Visible Skin Transformations with Expert Dermatology
          </h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Discover the stunning difference our treatments make. From acne
            reduction to anti-aging solutions, our <b>Before & After results</b>  speak
            for themselves. Explore our gallery to see real patient
            transformations and the true power of <b>advanced dermatology
            treatments in Dubai—</b>where science meets beauty and results are
            undeniable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-xl overflow-hidden shadow-md">
            <CompareImage
              leftImage={skin1}
              rightImage={skin12}
              sliderLineColor="#1D4C41"
              handleSize={40}
            />
          </div>

          <div className="rounded-xl overflow-hidden shadow-md">
            <CompareImage
              leftImage={skin2}
              rightImage={skin22}
              sliderLineColor="#1D4C41"
              handleSize={40}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#1D4C41] text-white px-4 sm:px-6 lg:px-16 py-12 rounded-t-3xl">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
              {/* Left Column (Sticky Heading) */}
              <div className="lg:w-1/2">
                <div className="lg:sticky lg:top-24">
                  <p className="text-white/80 text-sm font-medium mb-2">● Frequently Asked Questions</p>
                  <h2 className="text-3xl sm:text-4xl font-bold leading-snug">
                    Frequently asked<br />question find out more
                  </h2>
                  <p className="text-white/80 mt-4">
                    Have questions about our dermatology services? Our ‘Frequently Asked Questions’ section.
                  </p>
                  {/* <button className="mt-6 inline-flex items-center bg-white text-green-900 font-medium px-6 py-2 rounded-full hover:bg-gray-200 transition-all duration-200">
                    View All FAQs <span className="ml-2">→</span>
                  </button> */}
                </div>
              </div>
      
              {/* Right Column (Natural Scroll) */}
              <div className="lg:w-1/2 space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-white/30 pb-4">
                    <button
                      className="w-full flex justify-between items-center text-left"
                      onClick={() => toggle(index)}
                    >
                      <span className="text-lg font-medium">{faq.question}</span>
                      {openIndex === index ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                    <div
                      className={`mt-2 text-white/80 text-sm transition-all duration-300 ease-in-out ${
                        openIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
                      }`}
                    >
                      {faq.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        
        {/* Doctors Section */}

        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900"
          variants={itemVariants}
        >
          Meet Our Expert Team
        </motion.h2>

        <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {doctor.map((service, index) => (
          <a
            key={index}
            href={service.link}
            className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer transform hover:scale-105 transition-all duration-300"
          >
          <div
            key={index}
            className="relative rounded-2xl overflow-hidden shadow-md group"
          >
            
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C4942] via-green-700/30 to-transparent"></div>
            <div className="absolute bottom-5 left-5 text-white z-10">
              
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="text-sm">{service.description}</p>
            </div>
          </div>
          </a>
        ))}
      </div>
    </div>

        <div className="grid grid-cols-3 gap-2 lg:gap-4 pt-4 lg:pt-6">
          <div className="text-center">
            <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1C4942]">
              500+
            </div>
            <div className="text-xs sm:text-sm text-[#1C4942]">
              Happy Clients
            </div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1C4942]">
              15+
            </div>
            <div className="text-xs sm:text-sm text-gray-600">
              Years Experience
            </div>
          </div>
          <div className="text-center">
            <div className="text-xxl sm:text-2xl lg:text-3xl font-bold text-[#1C4942]">
              98%
            </div>
            <div className="text-xs sm:text-sm text-[#1C4942]">Success Rate</div>
          </div>
        </div>
        <br />

        {/* Testimonials Section */}
        <motion.div
          className="mb-20"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#1C4942]"
            variants={itemVariants}
          >
            What Our Clients Say
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-r from-white to-gray-50 rounded-3xl p-8 shadow-lg"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 text-lg" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 text-white bg-[#1C4942] from-[#1C4942] rounded-full flex items-center justify-center  font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.treatment}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}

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
          <input type="text" placeholder="First Name" className="" />
          <input type="text" placeholder="Last Name" className="" />
          <input type="email" placeholder="E-mail Address" className="" />
          <input type="tel" placeholder="Phone No." className="" />
          <input type="text" placeholder="Address" className=" md:col-span-2" />
          <input type="date" className="" />
          <input type="time" className="" />
          <select className="">
            <option>Service</option>
            <option>Laser Treatment</option>
            <option>Hair Transplant</option>
            <option>Skin Rejuvenation</option>
          </select>
          <select className="input">
            <option>Doctor</option>
            <option>Dr. Varsha Jayasimhan</option>
            <option>Dr. Arjun Rao</option>
            <option>Dr. Meena Kapoor</option>
          </select>
          <textarea
            placeholder="Write Message"
            rows="4"
            className="input md:col-span-2"
          ></textarea>
          <button className="bg-[#1C4942] text-white py-3 rounded-md hover:bg-green-700 transition md:col-span-2">
            Submit
          </button>
        </form>
      </div>
    </div>

      </div>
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

export default Home;
