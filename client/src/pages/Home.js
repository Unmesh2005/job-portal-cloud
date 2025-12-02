import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { Search, MapPin, DollarSign } from 'lucide-react';

const Home = () => {
    const [jobs, setJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async (search = '') => {
        try {
            const res = await api.get(`/jobs?search=${search}`);
            setJobs(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs(searchTerm);
    };

    return (
        <div>
            <div className="bg-indigo-700 rounded-lg p-8 mb-8 text-center text-white">
                <h1 className="text-4xl font-bold mb-4">Find Your Dream Job</h1>
                <p className="text-xl mb-8">Browse thousands of job openings from top companies</p>

                <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex">
                    <input
                        type="text"
                        placeholder="Job title, skills, or location..."
                        className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button type="submit" className="bg-indigo-500 px-6 py-3 rounded-r-lg hover:bg-indigo-400 font-semibold flex items-center">
                        <Search className="mr-2" /> Search
                    </button>
                </form>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {jobs.map((job) => (
                    <div key={job.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                        <h2 className="text-xl font-bold text-gray-800 mb-2">{job.title}</h2>
                        <div className="flex items-center text-gray-600 mb-2">
                            <MapPin className="h-4 w-4 mr-1" /> {job.location}
                        </div>
                        <div className="flex items-center text-gray-600 mb-4">
                            <DollarSign className="h-4 w-4 mr-1" /> {job.salary}
                        </div>
                        <p className="text-gray-600 mb-4 line-clamp-3">{job.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {job.skills && job.skills.split(',').map((skill, index) => (
                                <span key={index} className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
                                    {skill.trim()}
                                </span>
                            ))}
                        </div>
                        <Link to={`/jobs/${job.id}`} className="block text-center bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors">
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
