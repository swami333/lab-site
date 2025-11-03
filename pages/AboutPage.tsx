
import React from 'react';
import { DOCTORS } from '../constants';
import { Doctor } from '../types';

const DoctorCard: React.FC<{ doctor: Doctor }> = ({ doctor }) => (
    <div className="text-center bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <img className="w-32 h-32 rounded-full mx-auto" src={doctor.imageUrl} alt={doctor.name} />
        <h3 className="mt-4 text-xl font-semibold text-brand-blue">{doctor.name}</h3>
        <p className="text-brand-secondary">{doctor.specialty}</p>
    </div>
);

const AboutPage: React.FC = () => {
  const values = [
    { icon: '🎯', title: 'Accuracy', text: 'Delivering precise and reliable results is our top priority.' },
    { icon: '⏱️', title: 'Timeliness', text: 'We ensure prompt delivery of reports to facilitate timely care.' },
    { icon: '🤝', title: 'Integrity', text: 'Upholding the highest ethical standards in all our practices.' },
  ];

  return (
    <div className="bg-white">
      <div className="bg-brand-blue-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-brand-blue sm:text-5xl">About Blue Pearl Labs</h1>
          <p className="mt-4 text-xl text-gray-600">Your Health, Our Commitment.</p>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">Our Story</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Blue Pearl Health Tech Pvt Ltd was founded in Pune with a singular mission: to revolutionize the diagnostic landscape. We established Blue Pearl Labs to bring world-class diagnostic services directly to our community, combining cutting-edge technology with a team of dedicated experts to ensure you receive the best care possible.
                    </p>
                    <p className="mt-4 text-lg text-gray-600">
                        We believe that access to accurate health information is a fundamental right, and we are committed to making it accessible, affordable, and understandable for everyone.
                    </p>
                </div>
                <div className="flex justify-center">
                    <img src="https://picsum.photos/seed/about-story/500/350" alt="Lab Team" className="rounded-lg shadow-2xl"/>
                </div>
            </div>
        </div>
      </div>
      
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-center">
                <div>
                    <h3 className="text-2xl font-bold text-brand-blue">Our Mission</h3>
                    <p className="mt-2 text-gray-600">To provide accurate, timely, and reliable diagnostic services that empower patients and healthcare providers to make informed health decisions.</p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-brand-blue">Our Vision</h3>
                    <p className="mt-2 text-gray-600">To be the most trusted and patient-centric diagnostic laboratory network, known for our commitment to quality, innovation, and care.</p>
                </div>
            </div>
            <div className="mt-12">
                <h3 className="text-2xl font-bold text-brand-blue text-center">Our Core Values</h3>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map(value => (
                        <div key={value.title} className="p-6 bg-white rounded-lg shadow-md text-center">
                            <div className="text-4xl">{value.icon}</div>
                            <h4 className="mt-4 text-xl font-semibold">{value.title}</h4>
                            <p className="mt-2 text-gray-600">{value.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-brand-blue mb-10">Meet Our Experts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {DOCTORS.map(doctor => <DoctorCard key={doctor.id} doctor={doctor} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
