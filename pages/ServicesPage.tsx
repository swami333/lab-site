
import React from 'react';
import { DOCTORS, MACHINES } from '../constants';
import { Doctor, Machine } from '../types';

const DoctorCard: React.FC<{ doctor: Doctor }> = ({ doctor }) => (
    <div className="text-center bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <img className="w-32 h-32 rounded-full mx-auto" src={doctor.imageUrl} alt={doctor.name} />
        <h3 className="mt-4 text-xl font-semibold text-brand-blue">{doctor.name}</h3>
        <p className="text-brand-secondary">{doctor.specialty}</p>
    </div>
);

const MachineCard: React.FC<{ machine: Machine }> = ({ machine }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row items-center">
    <img className="w-full md:w-1/3 h-48 md:h-full object-cover" src={machine.imageUrl} alt={machine.name} />
    <div className="p-6">
      <h3 className="text-2xl font-bold text-brand-blue">{machine.name}</h3>
      <p className="mt-2 text-gray-600">{machine.description}</p>
    </div>
  </div>
);

const ServicesPage: React.FC = () => {
  return (
    <div>
      <div className="bg-brand-blue-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-brand-blue sm:text-5xl">Our Facilities & Services</h1>
          <p className="mt-4 text-xl text-gray-600">Combining expertise with technology for unparalleled diagnostic quality.</p>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-brand-blue mb-10">Our Esteemed Doctors</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {DOCTORS.map(doctor => <DoctorCard key={doctor.id} doctor={doctor} />)}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-brand-blue mb-10">State-of-the-Art Technology</h2>
          <div className="space-y-12">
            {MACHINES.map(machine => <MachineCard key={machine.id} machine={machine} />)}
          </div>
        </div>
      </div>
      
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-brand-blue">Our Lab Process</h2>
            <p className="mt-4 text-lg text-gray-600">
                From sample collection to report delivery, we follow a stringent, quality-controlled process to ensure accuracy and reliability at every step. Our automated systems minimize human error and ensure a fast turnaround time.
            </p>
            <div className="mt-8">
                <button 
                  onClick={() => alert('This would start a PDF download.')}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-secondary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary"
                >
                    <svg className="-ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Download Process PDF
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
