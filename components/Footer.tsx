
import React from 'react';
import { Link } from 'react-router-dom';

const FacebookIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
);

const TwitterIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
);

const SkypeIcon = () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22.48 15.02c-1.64 0-2.82 1.01-3.32 1.63-.5.62-.68 1.15-.68 1.15a1.2 1.2 0 01-.17 1.01c-.2.27-.47.45-.78.53-.31.08-.64.09-.97.03-.33-.06-.65-.18-.94-.37-.29-.19-.54-.45-.74-.76-.2-.31-.34-.67-.42-1.05-.08-.38-.08-.77-.01-1.15.07-.38.21-.75.4-1.1.19-.35.43-.68.7-.97.27-.29.58-.54.91-.73.33-.19.68-.33 1.05-.4.37-.07.74-.08 1.12-.01.38.07.74.2 1.07.39.33.19.63.43.88.72l.02.02c.25.29.45.61.59.96.14.35.22.72.23 1.1v.24c0 .02 0 .04-.01.06-.32-1.42-1.6-2.43-3.15-2.43-1.8 0-3.26 1.46-3.26 3.26s1.46 3.26 3.26 3.26c.94 0 1.77-.4 2.36-1.03l.01-.01.01-.01.01-.01c.2-.23.36-.5.47-.79.05-.12.08-.24.12-.37.03-.1.06-.2.08-.3l.02-.1c0-.02 0-.04.01-.06.01-.07.01-.14.01-.21v-.24c.03-1.67-1.31-3.03-2.98-3.03-1.68 0-3.04 1.36-3.04 3.04s1.36 3.04 3.04 3.04c.78 0 1.47-.3 2.02-.8l.02-.02c.55-.5 1.01-1.18 1.17-1.95.02-.12.04-.24.05-.36.01-.1.02-.2.03-.3l.01-.1c0-.03.01-.05.01-.08.01-.06.01-.13.01-.19v-.24zM8.1 3.51c-1.68 0-3.04 1.36-3.04 3.04s1.36 3.04 3.04 3.04 3.04-1.36 3.04-3.04S9.78 3.51 8.1 3.51zm0 4.88c-.99 0-1.8-1.01-1.8-2.25s.81-2.25 1.8-2.25 1.8 1.01 1.8 2.25-.81 2.25-1.8 2.25z"/></svg>
);


const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-blue-dark text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Blue Pearl Labs</h3>
            <p className="text-gray-300">Your trusted partner in diagnostics. Providing accurate and timely results to help you manage your health.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white"><span className="sr-only">Facebook</span><FacebookIcon /></a>
              <a href="#" className="text-gray-300 hover:text-white"><span className="sr-only">Twitter</span><TwitterIcon /></a>
              <a href="#" className="text-gray-300 hover:text-white"><span className="sr-only">Skype</span><SkypeIcon /></a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold tracking-wider uppercase">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white">About Us</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white">Services</Link></li>
              <li><Link to="/packages" className="text-gray-300 hover:text-white">Health Packages</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold tracking-wider uppercase">For Patients</h4>
            <ul className="mt-4 space-y-2">
              <li><Link to="/appointment" className="text-gray-300 hover:text-white">Book an Appointment</Link></li>
              <li><Link to="/reports" className="text-gray-300 hover:text-white">View Reports</Link></li>
              <li><Link to="/tests" className="text-gray-300 hover:text-white">Test Rate List</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold tracking-wider uppercase">Contact</h4>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li>Blue Pearl Health Tech Pvt Ltd</li>
              <li>Pune, Maharashtra, India</li>
              <li>Email: info@bluepearllabs.com</li>
              <li>Phone: +91 12345 67890</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Blue Pearl Health Tech Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
