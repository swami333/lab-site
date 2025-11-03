
import React from 'react';
import { Link } from 'react-router-dom';
import { HEALTH_PACKAGES } from '../constants';
import { HealthPackage } from '../types';

const PackageCard: React.FC<{ pkg: HealthPackage }> = ({ pkg }) => (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col border border-gray-200">
        <div className="p-6 flex-grow">
            {pkg.isOffer && (
                <div className="text-right -mt-2 -mr-2 mb-2">
                    <span className="text-xs font-bold bg-yellow-300 text-yellow-800 px-3 py-1 rounded-bl-lg">Special Offer</span>
                </div>
            )}
            <h3 className="text-2xl font-bold text-brand-blue">{pkg.name}</h3>
            <div className="my-4">
                <span className="text-4xl font-extrabold text-brand-secondary">₹{pkg.price}</span>
                {pkg.originalPrice && <span className="ml-2 text-lg text-gray-500 line-through">₹{pkg.originalPrice}</span>}
            </div>
            <p className="font-semibold text-gray-700 mb-2">Includes {pkg.testsIncluded.length} tests:</p>
            <ul className="text-sm text-gray-600 space-y-2 h-32 overflow-y-auto pr-2">
                {pkg.testsIncluded.map(test => (
                    <li key={test} className="flex items-start">
                        <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        <span>{test}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className="p-6 bg-gray-50 rounded-b-xl mt-auto">
            <Link to="/appointment" state={{ selectedPackage: pkg.name }} className="block w-full text-center bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition-colors">
                Book This Package
            </Link>
        </div>
    </div>
);

const HealthPackagesPage: React.FC = () => {
    return (
        <div>
            <div className="bg-brand-blue-light py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-brand-blue sm:text-5xl">Our Health Packages</h1>
                    <p className="mt-4 text-xl text-gray-600">Curated packages for your specific health needs.</p>
                </div>
            </div>
            
            <div className="bg-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-brand-secondary text-white rounded-lg p-8 mb-12 flex flex-col md:flex-row justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-bold">Special Summer Offer!</h2>
                            <p className="mt-2">Get up to 25% off on our most popular wellness packages.</p>
                        </div>
                        <Link to="/appointment" className="mt-4 md:mt-0 bg-white text-brand-secondary font-bold py-2 px-6 rounded-full hover:bg-gray-100 transition-colors">
                            Book Now
                        </Link>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {HEALTH_PACKAGES.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)}
                </div>
            </div>
        </div>
    );
};

export default HealthPackagesPage;
