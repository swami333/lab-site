
import React from 'react';
import { Link } from 'react-router-dom';
import { HEALTH_PACKAGES, MACHINES } from '../constants';

const HeroBanner: React.FC = () => (
  <div className="relative bg-brand-blue-light">
    <div className="max-w-7xl mx-auto">
      <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
          <div className="sm:text-center lg:text-left">
            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
              <span className="block text-brand-blue">Precision Diagnostics.</span>
              <span className="block text-brand-secondary">Personalized Care.</span>
            </h1>
            <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              Blue Pearl Labs is committed to providing state-of-the-art diagnostic services with accuracy and efficiency, empowering you to take control of your health.
            </p>
            <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
              <div className="rounded-md shadow">
                <Link to="/appointment" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-blue hover:bg-brand-blue-dark md:py-4 md:text-lg md:px-10">
                  Book Appointment
                </Link>
              </div>
              <div className="mt-3 sm:mt-0 sm:ml-3">
                <Link to="/packages" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-brand-blue bg-indigo-100 hover:bg-indigo-200 md:py-4 md:text-lg md:px-10">
                  View Packages
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
      <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://picsum.photos/seed/lab-hero/1200/800" alt="Laboratory" />
    </div>
  </div>
);

const ServiceHighlight: React.FC = () => {
    const highlights = [
        { icon: '📅', title: 'Book Appointment', desc: 'Schedule your tests online with ease.', link: '/appointment' },
        { icon: '📄', title: 'View Reports', desc: 'Access your reports securely online.', link: '/reports' },
        { icon: '💖', title: 'Health Packages', desc: 'Choose from a range of curated health checkups.', link: '/packages' },
    ];
    return (
        <div className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {highlights.map(item => (
                        <div key={item.title} className="text-center p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <div className="text-5xl mb-4">{item.icon}</div>
                            <h3 className="text-xl font-bold text-brand-blue">{item.title}</h3>
                            <p className="mt-2 text-gray-600">{item.desc}</p>
                            <Link to={item.link} className="mt-4 inline-block text-brand-secondary font-semibold hover:underline">Learn More &rarr;</Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

const FeaturedPackages: React.FC = () => (
    <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-10 text-brand-blue">Popular Health Packages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {HEALTH_PACKAGES.slice(0, 3).map(pkg => (
                    <div key={pkg.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
                        <div className="p-6 flex-grow">
                            {pkg.isOffer && <span className="text-xs font-bold bg-yellow-300 text-yellow-800 px-2 py-1 rounded-full mb-2 inline-block">Special Offer</span>}
                            <h3 className="text-xl font-semibold text-gray-800">{pkg.name}</h3>
                            <div className="my-4">
                                <span className="text-3xl font-bold text-brand-secondary">₹{pkg.price}</span>
                                {pkg.originalPrice && <span className="ml-2 text-gray-500 line-through">₹{pkg.originalPrice}</span>}
                            </div>
                            <ul className="text-sm text-gray-600 space-y-2">
                                {pkg.testsIncluded.slice(0, 4).map(test => <li key={test} className="flex items-center"><svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>{test}</li>)}
                                {pkg.testsIncluded.length > 4 && <li>... and more</li>}
                            </ul>
                        </div>
                        <div className="p-6 bg-gray-50">
                            <Link to="/appointment" className="w-full text-center bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-90 transition-colors">Book Now</Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const AdvancedMachines: React.FC = () => (
  <div className="bg-white py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-brand-blue">Advanced Technology</h2>
        <p className="mt-4 text-lg text-gray-600">We use globally renowned, state-of-the-art equipment for accurate results.</p>
      </div>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
        {MACHINES.map(machine => (
          <div key={machine.id} className="text-center">
            <img src={machine.imageUrl.replace('/600/400', '/300/200')} alt={machine.name} className="h-24 mx-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"/>
            <p className="mt-2 text-sm font-medium text-gray-700">{machine.name}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MobileAppBanner: React.FC = () => (
  <div className="bg-brand-blue text-white">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        <span className="block">Get the Blue Pearl Labs app.</span>
        <span className="block text-brand-secondary">Health at your fingertips.</span>
      </h2>
      <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
        <div className="inline-flex rounded-md shadow">
          <a href="#" className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-brand-blue bg-white hover:bg-indigo-50">
            Download App
          </a>
        </div>
      </div>
    </div>
  </div>
);

const HomePage: React.FC = () => {
  return (
    <div>
      <HeroBanner />
      <ServiceHighlight />
      <FeaturedPackages />
      <AdvancedMachines />
      <MobileAppBanner />
    </div>
  );
};

export default HomePage;
