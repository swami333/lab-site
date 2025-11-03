
import React from 'react';
import { CONTACT_CENTERS } from '../constants';
import { ContactCenter } from '../types';

const ContactCard: React.FC<{ center: ContactCenter }> = ({ center }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold text-brand-blue">{center.name}</h3>
        <p className="mt-2 text-gray-600">{center.address}</p>
        <div className="mt-4 space-y-1">
            <p className="text-sm text-gray-700"><strong>Phone:</strong> {center.phone}</p>
            <p className="text-sm text-gray-700"><strong>Email:</strong> {center.email}</p>
        </div>
    </div>
);

const ContactPage: React.FC = () => {
    return (
        <div>
            <div className="bg-brand-blue-light py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-brand-blue sm:text-5xl">Contact Us</h1>
                    <p className="mt-4 text-xl text-gray-600">We're here to help. Reach out to us at any of our centers.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {CONTACT_CENTERS.map(center => <ContactCard key={center.id} center={center} />)}
                </div>
            </div>

            <div className="mb-16">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-brand-blue mb-8">Our Location</h2>
                    <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-xl">
                        <iframe
                            src={CONTACT_CENTERS[0].mapEmbedUrl}
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            title="Main Branch Location"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
