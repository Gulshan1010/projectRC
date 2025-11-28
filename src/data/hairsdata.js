import { Award, Users, Calendar, Shield } from "lucide-react";

import hairtreat from "../image/hari-treatment-3.1.webp";
import hair1 from "../image/hair1.jpg";
import hair2 from "../image/hair2.webp";
import hair3 from "../image/hair3.webp";
import hair4 from "../image/hair12.jpg";
import hairdam from "../image/hair14.jpg";
import hairf from "../image/hair15.jpg";
export const hairsdata = {
  hero: {
    title: "Best Hair Treatment in Dubai | Top Hair",
    subtitle: "Revitalize your Hair with our cutting-edge therapies.",
    buttonText: "Explore Hair Care",
  },
  sidebar: {
    title: "Hair Services",
    services: [
      {
        link: "/aesthetic_dermatology/hair-treatments/hair-loss",
        im: "Hair Loss",
      },
      {
        link: "/aesthetic_dermatology/hair-treatments/hair-growth",
        im: "Hair Growth",
      },
      {
        link: "/aesthetic_dermatology/hair-treatments/hairPRP",
        im: "Hair PRP",
      },
      {
        link: "/aesthetic_dermatology/hair-treatments/hair-removal",
        im: "Hair Removal",
      },
    ],
  },
  content: {
    title: "Restoration Clinic - Rama Care",
    description:
      "At Rama Care Polyclinic, we understand how important healthy, strong hair is to your confidence and overall appearance. Whether you’re dealing with hair loss, thinning, dryness, dandruff, or other scalp issues, our expert team is here to help. If you're looking for the best hair treatment clinic in Dubai, you’ve come to the right place. Our advanced, personalized treatments are designed to bring back life, strength, and shine to your hair.",
    mainImage: hairtreat,
    alt:"Restoration Clinic at RamaCare – expert solutions for skin, hair, and body rejuvenation",

    services: [
      {
        title: "Why Choose Dubai for Hair Treatments?",
        description:
          "Dubai’s reputation as a global leader in aesthetics extends to its world-class hair treatment facilities. The city combines state-of-the-art technology, internationally trained specialists, and a commitment to personalized care, making it a go-to destination for anyone seeking Hair Treatment in Dubai. Here’s why Dubai stands out:",
        a: "Advanced Technology:",
        b: "Expert Professionals:",
        c: "Luxury and Comfort:",
        d: "Diverse Options:",
        e: "Clinics in Dubai use the latest innovations, such as platelet-rich plasma (PRP) therapy, laser treatments, and stem cell therapies, to address a wide range of hair concerns.",
        f: " Many clinics boast dermatologists and trichologists trained in top institutions worldwide, ensuring you receive expert care.",
        g: " From sleek, modern facilities to VIP treatment rooms, Dubai’s clinics offer a premium experience that aligns with the city’s high standards.",
        h: "Whether you need a solution for hair thinning, scalp issues, or cosmetic enhancements, Dubai’s clinics provide a comprehensive range of treatments.",
      },
    ],
    gallery: [hair3, hair1],
    features: [
      {
        title: "1. Hair Loss (Alopecia)",
        description:
          "Hair loss can be caused by genetics, stress, hormonal imbalance, or medical conditions. Our clinic offers personalized hair loss treatments including PRP therapy, mesotherapy, and medication support.",
        image: hair2,
        alt:"Effective hair loss (alopecia) treatments for healthier, fuller hair.",
      },
      {
        title: "2. Thinning Hair",
        description:
          "Hair thinning is often an early sign of hair loss. We provide therapies that stimulate hair growth, strengthen existing strands, and improve scalp health.",
        image: hair4,
        alt:"Advanced treatments for thinning hair to restore volume and strength.",
      },
      {
        title: " 3. Dandruff and Itchy Scalp",
        description:
          "We offer treatments to tackle dandruff, flakiness, and dryness, often caused by fungal or bacterial infections, or harsh weather.",
        image: hairdam,
        alt:"Relief from dandruff and itchy scalp with targeted hair care solutions.",
      },
      {
        title: "4. Damaged Hair from Styling or Chemicals",
        description:
          " Heat styling, frequent coloring, and chemical treatments can leave hair weak and brittle. Our restorative treatments nourish and repair hair from within.",
        image: hairf,
        alt:"weite a image alt text seo feiendly and short about ",
      },
      {
        title: "5. Oily or Dry Scalp Conditions",
        description:
          "We address imbalances in scalp oil production through targeted treatments and deep scalp detoxes.",
        image: hair2,
        alt:"Specialized care for oily or dry scalp conditions to restore balance and health.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    questions: [
      {
        question: "Who Can Benefit from Our Hair Treatments?",
        answer:
          "Almost anyone experiencing hair or scalp issues can benefit from our therapies. We treat:",
        answers: "Men and women with genetic or hormonal hair loss",
        answer1: "Individuals with patchy hair loss or thinning",
        answer2: "Those recovering from illness or stress-induced hair fall",
        answer3: "People who want to maintain healthy, strong hair",
        answer4:
          "Our solutions are suitable for all hair types—curly, straight, wavy, or coily.",
      },
      {
        question: "Step-by-Step Hair Treatment Process at Rama Care",
        answer:
          "To ensure the best possible outcome, we follow a structured, personalized process:",
        answers: "1. Detailed Consultation",
        answer1: "2. Scalp Analysis",
        answer2: "3. Personalized Plan",
        answer3: "4. Treatment Sessions",
        answer4: "5. Follow-Up and Maintenance",
      },
      {
        question: "Tips for Maintaining Healthy Hair Post-Treatment",
        answer:
          "To support your recovery and maintain results from the best hair treatment clinic in Dubai, here are a few tips:",
        answers: "Use sulfate-free, dermatologically tested shampoos",
        answer1: "Avoid heat styling and chemical products for a few weeks",
        answer2: "Follow a protein-rich diet and stay hydrated",
        answer3: "Schedule maintenance sessions as advised by our experts",
        answer4: "Manage stress and get adequate sleep",
      },
      {
        question:
          "Why Choose Rama Care – The Best Hair Treatment Polyclinic in Dubai?",
        answer:
          "At Rama Care Polyclinic, we combine medical expertise with modern technology and traditional healing to offer truly comprehensive hair care. Here’s why we are considered the best hair treatment clinic in Dubai:",
        answers: "Certified dermatologists and trichologists on-site",
        answer1: "In-house Ayurvedic experts offering chemical-free therapies",
        answer2: "Use of FDA-approved machines and evidence-based solutions",
        answer3: "Personalized care plans with free consultation options",
        answer4: "High patient satisfaction with visible, lasting results",
      },
      {
        question: "Affordable Hair Treatment Packages in Dubai",
        answer:
          "We believe that quality care should be accessible to everyone. That’s why we offer budget-friendly packages for:",
        answers: "PRP Hair Treatment",
        answer1: "Hair Boosters & Mesotherapy",
        answer2: "Combination Therapies",
        answer3: "Herbal Scalp Detox",
        answer4: "Herbal Scalp Detox",
      },
    ],
  },
  stats: [
    { icon: Award, value: "10+", label: "Years of Experience" },
    { icon: Users, value: "5K+", label: "Happy Patients" },
    { icon: Calendar, value: "15+", label: "Treatments Offered" },
    { icon: Shield, value: "100%", label: "Safe & Certified" },
  ],
  treatments: {
    title: "Our Skin Treatments",
    subtitle: "Effective solutions for every skin type.",
    items: [
      {
        image: "/images/facial.jpg",
        name: "Glow Facial",
        description: "Brighten dull skin in just one session.",
        duration: "45 mins",
        price: "₹1500",
        features: ["Quick recovery", "No downtime", "Hydration boost"],
      },
    ],
  },
  doctors: {
    items: [],
  },
  testimonials: {
    title: "Patient Testimonials",
    subtitle: "What our patients are saying",
    items: [
      {
        name: "Aditi Verma",
        comment: "Amazing transformation in just 3 sessions!",
        treatment: "Chemical Peel",
        rating: 5,
        image: "/images/user1.jpg",
      },
    ],
  },
  footer: {
    companyName: "Rama Skin Clinic",
    description: "Advanced skin and wellness solutions under one roof.",
    quickLinks: ["Home", "Skin", "Dentistry", "Hair", "About", "Contact"],
    services: ["Acne", "Laser", "Glow Therapy", "Skin Polishing"],
    contact: {
      address: "123 Wellness Street, Delhi",
      phone: "+91-9876543210",
      email: "info@ramaclinic.com",
      hours: "Mon–Sat: 10am–7pm",
    },
  },
};
