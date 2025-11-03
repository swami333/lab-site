
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const BookAppointmentPage: React.FC = () => {
    const location = useLocation();
    const { selectedPackage } = (location.state as { selectedPackage?: string }) || {};

    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: '',
        department: selectedPackage || 'General',
        date: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.mobile || !formData.date) {
            setError('Please fill in all required fields: Name, Mobile, and Date.');
            return;
        }
        setError('');
        console.log('Form Submitted:', formData);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="max-w-2xl mx-auto py-16 px-4 text-center">
                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold">Thank You!</h2>
                    <p className="mt-2">Your appointment has been successfully booked. Our team will contact you shortly to confirm the details. A confirmation email has been sent to {formData.email}.</p>
                    <button onClick={() => setIsSubmitted(false)} className="mt-6 bg-brand-blue text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-blue-dark transition-colors">
                        Book Another Appointment
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="bg-brand-blue-light py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-brand-blue sm:text-5xl">Book an Appointment</h1>
                    <p className="mt-4 text-xl text-gray-600">Schedule your visit in a few easy steps.</p>
                </div>
            </div>

            <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-white p-8 rounded-lg shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name *</label>
                            <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                        </div>
                        <div>
                            <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">Mobile Number *</label>
                            <input type="tel" name="mobile" id="mobile" required value={formData.mobile} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                        </div>
                        <div>
                            <label htmlFor="department" className="block text-sm font-medium text-gray-700">Test / Package / Department</label>
                            <select id="department" name="department" value={formData.department} onChange={handleChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm rounded-md bg-white">
                                <option>General</option>
                                <option>Basic Wellness Checkup</option>
                                <option>Advanced Heart Health</option>
                                <option>Hematology</option>
                                <option>Biochemistry</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Preferred Date *</label>
                            <input type="date" name="date" id="date" required value={formData.date} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" min={new Date().toISOString().split("T")[0]}/>
                        </div>

                        {error && <p className="text-sm text-red-600">{error}</p>}

                        <div>
                            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-brand-blue hover:bg-brand-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors">
                                Confirm Appointment
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookAppointmentPage;
