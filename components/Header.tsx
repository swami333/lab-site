import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const LogoIcon: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-brand-blue">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4Z" fill="currentColor"/>
    <path d="M12 6C9.23858 6 7 8.23858 7 11C7 13.7614 9.23858 16 12 16C12.5523 16 13 15.5523 13 15C13 14.4477 12.5523 14 12 14C10.3431 14 9 12.6569 9 11C9 9.34315 10.3431 8 12 8C13.6569 8 15 9.34315 15 11C15 11.5523 15.4477 12 16 12C16.5523 12 17 11.5523 17 11C17 8.23858 14.7614 6 12 6Z" fill="currentColor"/>
  </svg>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { loggedInPatient, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Tests', path: '/tests' },
    { name: 'Packages', path: '/packages' },
    { name: 'Contact', path: '/contact' },
  ];

  const guestActionLinks = [
    { name: 'Book Appointment', path: '/appointment', primary: true },
    { name: 'View Report', path: '/login', primary: false },
  ];

  const userActionLinks = [
      { name: 'Dashboard', path: '/dashboard', primary: false },
  ];
  
  const linkClass = "px-3 py-2 rounded-md text-sm font-medium transition-colors";
  const activeLinkClass = "text-brand-blue bg-brand-blue-light";
  const inactiveLinkClass = "text-gray-700 hover:bg-gray-100 hover:text-brand-blue";

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2">
              <LogoIcon />
              <span className="text-2xl font-bold text-brand-blue">Blue Pearl Labs</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <nav className="flex items-center space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) => `${linkClass} ${isActive ? activeLinkClass : inactiveLinkClass}`}
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center space-x-2">
              {loggedInPatient ? (
                <>
                  <span className="text-sm font-medium text-gray-700 hidden lg:block">Welcome, {loggedInPatient.name.split(' ')[0]}</span>
                   <Link to="/dashboard" className={`text-sm font-semibold py-2 px-4 rounded-full transition-all duration-300 bg-transparent border border-brand-blue text-brand-blue hover:bg-brand-blue-light`}>
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className={`text-sm font-semibold py-2 px-4 rounded-full transition-all duration-300 bg-brand-secondary text-white hover:bg-opacity-90`}>
                    Logout
                  </button>
                </>
              ) : (
                guestActionLinks.map(link => (
                  <Link key={link.name} to={link.path} className={`text-sm font-semibold py-2 px-4 rounded-full transition-all duration-300 ${link.primary ? 'bg-brand-secondary text-white hover:bg-opacity-90' : 'bg-transparent border border-brand-blue text-brand-blue hover:bg-brand-blue-light'}`}>
                    {link.name}
                  </Link>
                ))
              )}
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-brand-blue hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-blue"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                {link.name}
              </NavLink>
            ))}
            <div className="border-t border-gray-200 my-2"></div>
            {loggedInPatient ? (
              <>
                 <NavLink to="/dashboard" onClick={() => setIsOpen(false)} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                    Dashboard
                  </NavLink>
                <button onClick={handleLogout} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-brand-blue">
                  Logout
                </button>
              </>
            ) : (
              guestActionLinks.map((link) => (
                <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                  {link.name}
                </NavLink>
              ))
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;