
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { SCE_LOGO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              {SCE_LOGO}
              <span className="text-2xl font-bold text-white">SCE</span>
            </div>
            <p className="text-sm leading-relaxed opacity-80">
              Shailly Computer Education is dedicated to providing high-quality digital education and skill-building programs to empower the next generation of professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-forest transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-forest transition-colors"><Twitter size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-forest transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-forest transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-forest transition-colors">Home</Link></li>
              <li><Link to="/courses" className="hover:text-forest transition-colors">Our Courses</Link></li>
              <li><Link to="/about" className="hover:text-forest transition-colors">About SCE</Link></li>
              <li><Link to="/privacy" className="hover:text-forest transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-forest transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Course Categories</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/courses" className="hover:text-forest transition-colors">Accounting & Finance</Link></li>
              <li><Link to="/courses" className="hover:text-forest transition-colors">Web Development</Link></li>
              <li><Link to="/courses" className="hover:text-forest transition-colors">Graphics Design</Link></li>
              <li><Link to="/courses" className="hover:text-forest transition-colors">Digital Literacy</Link></li>
              <li><Link to="/courses" className="hover:text-forest transition-colors">Language Skills</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">Get In Touch</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-forest shrink-0" />
                <span>Gujarat, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-forest shrink-0" />
                <span>+91 99047 08232</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-forest shrink-0" />
                <span>shaillyce2019@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-60">
          <p>© 2019 Shailly Computer Education. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Powered by Shailly Foundation</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
