import React from 'react';
import { Link } from 'react-router-dom';
// Keep UI icons from Lucide
import { MapPin, Phone, Mail } from 'lucide-react';
// Use Font Awesome for Social Media from react-icons
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row g-5 text-start">
          <div className="col-lg-4">
            <h3 className="fw-bold text-white mb-4">Urban<span className="text-golden">Ease</span></h3>
            <p className="opacity-75 small lh-lg">Premium marketplace for home services and expert tutors. Verified professionals at your doorstep.</p>
            
            {/* UPDATED SOCIAL ICONS */}
            <div className="d-flex gap-3 mt-4">
              <a href="#" className="text-golden transition-all hover-lift"><FaFacebook size={22}/></a>
              <a href="#" className="text-golden transition-all hover-lift"><FaInstagram size={22}/></a>
              <a href="#" className="text-golden transition-all hover-lift"><FaTwitter size={22}/></a>
              <a href="#" className="text-golden transition-all hover-lift"><FaLinkedin size={22}/></a>
            </div>
          </div>

          <div className="col-md-4 col-lg-2">
            <h6 className="fw-bold text-uppercase mb-4 text-golden ls-1 small">Company</h6>
            <ul className="list-unstyled opacity-75 small d-grid gap-2">
              <li><Link to="/about" className="text-white text-decoration-none">About Us</Link></li>
              <li><Link to="/services" className="text-white text-decoration-none">Our Services</Link></li>
              <li><Link to="/terms" className="text-white text-decoration-none">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div className="col-md-4 col-lg-3">
            <h6 className="fw-bold text-uppercase mb-4 text-golden ls-1 small">Support</h6>
            <ul className="list-unstyled opacity-75 small d-grid gap-2">
              <li><Link to="/faq" className="text-white text-decoration-none">FAQs</Link></li>
              <li><Link to="/contact" className="text-white text-decoration-none">Contact Support</Link></li>
              <li><Link to="/refund" className="text-white text-decoration-none">Refund Policy</Link></li>
            </ul>
          </div>

          <div className="col-md-4 col-lg-3">
            <h6 className="fw-bold text-uppercase mb-4 text-golden ls-1 small">Contact Us</h6>
            <ul className="list-unstyled opacity-75 small d-grid gap-3">
              <li className="d-flex gap-2 align-items-center"><MapPin size={16} className="text-golden"/> 123 Urban Street, Tech City</li>
              <li className="d-flex gap-2 align-items-center"><Phone size={16} className="text-golden"/> +1 800 123 456</li>
              <li className="d-flex gap-2 align-items-center"><Mail size={16} className="text-golden"/> support@urbanease.com</li>
            </ul>
          </div>
        </div>
        <hr className="mt-5 border-secondary border-opacity-25" />
        <p className="text-center small opacity-50 mb-0 py-2">© 2024 UrbanEase Platform. All rights reserved.</p>
      </div>
      <style>{`
        .hover-lift:hover { transform: translateY(-3px); color: #fff !important; transition: 0.3s; }
      `}</style>
    </footer>
  );
};

export default Footer;