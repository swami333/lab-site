
import React, { useState, useMemo } from 'react';
import { TESTS } from '../constants';
import { Test } from '../types';

const TestListItem: React.FC<{ test: Test }> = ({ test }) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center p-4 border-b">
        <div>
            <p className="font-semibold text-brand-blue">{test.name}</p>
            <p className="text-sm text-gray-500 md:hidden">{test.category}</p>
        </div>
        <div className="hidden md:block text-gray-600">{test.category}</div>
        <div className="text-right md:text-left text-gray-800 font-medium">₹{test.price.toFixed(2)}</div>
        <div className="text-right md:text-left">
            <button className="bg-brand-secondary text-white text-sm font-bold py-2 px-4 rounded-full hover:bg-opacity-90 transition-colors">Book</button>
        </div>
    </div>
);

const TestRateListPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...Array.from(new Set(TESTS.map(t => t.category)))];

    const filteredTests = useMemo(() => {
        return TESTS.filter(test => {
            const matchesSearch = test.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || test.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory]);

    return (
        <div>
            <div className="bg-brand-blue-light py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-brand-blue sm:text-5xl">Test Directory</h1>
                    <p className="mt-4 text-xl text-gray-600">Find detailed information and pricing for all our tests.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white p-6 rounded-lg shadow-md mb-8 sticky top-20 z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Search for a test..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-blue focus:border-brand-blue"
                        />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand-blue focus:border-brand-blue bg-white"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-100 font-bold text-gray-600 border-b">
                        <div>Test Name</div>
                        <div className="hidden md:block">Department</div>
                        <div className="text-right md:text-left">Price</div>
                        <div className="text-right md:text-left">Action</div>
                    </div>
                    <div>
                        {filteredTests.length > 0 ? (
                            filteredTests.map(test => <TestListItem key={test.id} test={test} />)
                        ) : (
                            <p className="text-center p-8 text-gray-500">No tests found matching your criteria.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TestRateListPage;
