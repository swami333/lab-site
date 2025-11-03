import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';


const LoginPage: React.FC = () => {
    const [patientId, setPatientId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const success = login(patientId, password);
        
        if (success) {
            navigate('/dashboard');
        } else {
            setError('Invalid Patient ID or Password.');
        }
    };

    return (
        <div>
            <div className="bg-brand-blue-light py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-brand-blue sm:text-5xl">Patient Portal</h1>
                    <p className="mt-4 text-xl text-gray-600">Access your medical reports securely.</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-white p-8 rounded-lg shadow-xl max-w-md mx-auto">
                    <h2 className="text-center text-2xl font-bold text-gray-800 mb-6">Patient Login</h2>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label htmlFor="patientId" className="block text-sm font-medium text-gray-700">Patient ID</label>
                            <input 
                                placeholder="e.g., PID-001" 
                                type="text" 
                                name="patientId" 
                                id="patientId" 
                                required 
                                value={patientId}
                                onChange={(e) => setPatientId(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                            <input 
                                placeholder="e.g., password123" 
                                type="password" 
                                name="password" 
                                id="password" 
                                required 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-blue focus:border-brand-blue" />
                        </div>
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <div>
                            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-brand-blue hover:bg-brand-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors">
                                Login
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;