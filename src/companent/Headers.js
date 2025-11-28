import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Headers = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const menuItems = [
    {
      name: 'Aesthetic Dermatology',
      key: 'aesthetic',
      href:'/aesthetic_dermatology',
      items: [
        { name: 'Skin Treatments', href: '/aesthetic_dermatology/skin-treatments' },
        { name: 'Hair Treatments', href: '/aesthetic_dermatology/hair-treatments' },
        { name: 'Laser Treatments', href: '/aesthetic_dermatology/laser-treatments' },
        { name: 'Body Shaping', href: '/aesthetic_dermatology/body-treatments' }
      ]
    },
    {
      name: 'Dental',
      key: 'dental',
      href:'/dental',
      items: [
        { name: 'Composite veneers', href: '/dental/composite-veneers' },
        { name: 'Dental Veneers', href: '/dental/dental-veneer' },
        { name: 'Root Canal Treatment', href: '/dental/root-canal-treatment' },
        { name: 'Snap On Smile', href: '/dental/snap-on-smile' },
        { name: 'Teeth Bleaching', href: '/dental/teeth-bleaching' },
        { name: 'Teeth Dentures', href: '/dental/Teeth-denture' },
        { name: 'Teeth Composite Restoration', href: '/dental/teeth-composite-restoration' },
        { name: 'Braces (Metal & Ceramic)', href: '/dental/braces-metal-ceramic' },
        { name: 'Dental Crown Bridges', href: '/dental/dental-crown-bridges' },
        { name: 'Teeth scaling & Polishing', href: '/dental/teeth-scaling-polishing' },
        { name: 'Gum Disease treatment', href: '/dental/gum-disease-treatment' }
      ]
    },
    {
      name: 'Ayurveda',
      key: 'ayurveda',
      href:'/ayurveda',
      items: [
        { name: 'Ayurvedic hair Treatment', href: '/ayurveda/ayurvedic-hairfall-treatment' },
        { name: 'Analysis of individual', href: '/ayurveda/analysis-of-individual' },
        { name: 'Skin Diseases Treatment', href: '/ayurveda/skin-diseases-treatment' },
        { name: 'Ayurvedic Diet Plan', href: '/ayurveda/ayurvedic-diet-plan' },
        { name: 'Panchakarma Treatment', href: '/ayurveda/panchakarma-treatment' },
        { name: 'Gastrointestinal Diseases Treatment', href: '/ayurveda/gastrointestinal-diseases-treatment' },
        { name: 'PCOS Treatment', href: '/ayurveda/ayurvedic-dandruff-treatment' }
      ]
    },
    {
      name: 'Physiotherapy',
      key: 'physiotherapy',
      href:'/physiotherapy',
      items: [
        { name: 'Ultrasound Therapy', href: '/physiotherapy/ultrasound-therapy' },
        { name: 'Electrotherapy', href: '/physiotherapy/electrotherapy' },
        { name: 'Pelvic Floor Therapy', href: '/physiotherapy/pelvic-floor-therapy' },
        { name: 'Scoliosis Treatment', href: '/physiotherapy/scoliosis-treatment' },
        { name: 'Functional Exercises', href: '/physiotherapy/functional-exercises' },
        { name: 'Dry Needling', href: '/physiotherapy/dry-needling' }
      ]
    },
    {
      name: 'General Physician',
      key: 'general',
      href:'/general-physician',
      items: [
        { name: 'Gastrointestinal Disorders', href: '/general-physician/gastrointestinal-disorders' },
        { name: 'Management of Allergy', href: '/general-physician/management-of-allergy' },
        { name: 'Wound Stitching Services', href: '/general-physician/wound-stitching-services' },
        { name: 'Minor Injury Care', href: '/general-physician/minor-injury-care' },
        { name: 'Treatment of Acute Infections', href: '/general-physician/treatment-of-acute-infections' },
        { name: 'Dyslipidemia Diagnosis and Treatment', href: '/general-physician/dyslipidemia-diagnosis-and-treatment' },
        { name: 'Personalized Slimming Programs', href: '/general-physician/personalized-slimming-programs' },
        { name: 'Thyroid Dysfunction Solutions', href: '/general-physician/thyroid-dysfunction-solutions' },
        { name: 'Asthma and COPD Expertise', href: '/general-physician/asthma-and-copd-expertise' },
        { name: 'Diabetes Mellitus Care', href: '/general-physician/diabetes-mellitus-care' },
        { name: 'Specialized Hypertension Management', href: '/general-physician/specialized-hypertension-management' },
        { name: 'Expertise in Routine Check-Ups', href: '/general-physician/expertise-in-routine-check-ups' },
        { name: 'Comprehensive Physical Examinations', href: '/general-physician/comprehensive-physical-examinations' }
      ]
    },
    {
      name: 'Facial',
      key: 'facial',
      href:'/facial',
      items: [
        { name: 'Signature Hydra Facial', href: '/facial/signature-hydra-facial' },
        { name: 'PRP', href: '/facial/prp' },
        { name: 'Golden Elixir Facial', href: '/facial/golden-elixir-facial' },
        { name: 'Exosomes Facial Dubai', href: '/facial/exosomes-facial-dubai' },
        { name: 'Oxygeneo Illuminate Facial', href: '/facial/oxygeneo-illuminate-facial' }
      ]
    }
  ];

  return (
    <nav className="w-full py-4 px-6 bg-[#1C4942] shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-white">
          <Link to="/home">Rama Care</Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden text-white lg:flex items-center space-x-8">
          <ul className="flex space-x-4 text-sm font-medium">
            {menuItems.map((item) => (
              <li key={item.key} className="relative group">
                <div className="cursor-pointer flex items-center gap-1 py-2">
                  <Link to={item.href} >
                  <span className="whitespace-nowrap">{item.name}</span>
                  </Link>
                  <ChevronDown className="w-4 h-4" />
                </div>

                {/* Desktop Dropdown */}
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#1C4942] text-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className={`py-2 ${item.items.length > 4 ? 'max-h-80 overflow-y-scroll' : ''}`}>
                    {item.items.map((subItem, index) => (
                      <Link 
                        key={index}
                        to={subItem.href} 
                        className="block px-4 py-2 text-sm text-white hover:bg-[#004242]"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ))}
            
            <li className="cursor-pointer py-2">
              <Link to="/contact" className="whitespace-nowrap">Contact Us</Link>
            </li>
            <li className="cursor-pointer py-2">
              <Link to="/contact" className="whitespace-nowrap">Blogs</Link>
            </li>
            <li className="cursor-pointer ">
              <Link to="/contact">
              <button 
              className="  text-[#1C4942] hover:bg-gradient-to-r from-[#1C4942] to-[#008080] text-white px-1 py-2 rounded-full  text-base transition-all transform hover:scale-105 shadow-xl"
              >Book Appointment</button></Link>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={toggleMenu}
            className="p-2 rounded-lg"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`lg:hidden transition-all duration-300 ${
        isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
      } overflow-hidden`}>
        <div className="px-6 py-4 bg-white border-t border-gray-200 mt-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.key} className="border-b border-gray-200 pb-2">
                <button
                  onClick={() => toggleDropdown(item.key)}
                  className="w-full flex items-center justify-between text-left py-2"
                ><Link 
                        
                        to={item.href} 
                        className="block py-2 px-3 text-sm text-gray-600"
                      >
                        <span className="text-base font-medium">{item.name}</span>
                      </Link>
                  
                  <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${
                    activeDropdown === item.key ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {/* Mobile Dropdown Content */}
                <div className={`overflow-hidden transition-all duration-300 ${
                  activeDropdown === item.key ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
                }`}>
                  <div className={`pl-4 space-y-1 ${item.items.length > 4 ? 'max-h-64 overflow-y-scroll' : ''}`}>
                    {item.items.map((subItem, index) => (
                      <Link 
                        key={index}
                        to={subItem.href} 
                        className="block py-2 px-3 text-sm text-gray-600"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ))}

            <li className="py-2">
              <Link to="/contact" className="block text-base font-medium">Contact Us</Link>
            </li>
            <li className="py-2">
              <Link to="/contact"
              className="bg-gradient-to-r from-[#1C4942] to-[#008080] hover:from-[#1C4942] hover:to-[#1C4942] text-white px-12 py-4 rounded-full font-semibold text-base transition-all transform hover:scale-105 shadow-xl"
              >Book </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Headers;