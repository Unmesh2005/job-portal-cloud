import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';

const PostJob = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        skills: '',
        salary: '',
        location: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [jobId, setJobId] = useState(null);

    useEffect(() => {
        if (location.state && location.state.job) {
            const { job } = location.state;
            setFormData({
                title: job.title,
                description: job.description,
                skills: job.skills || '',
                salary: job.salary || '',
                location: job.location || ''
            });
            setIsEditing(true);
            setJobId(job.id);
        }
    }, [location.state]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/jobs/${jobId}`, formData);
            } else {
                await api.post('/jobs', formData);
            }
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
            <h1 className="text-2xl font-bold mb-6">{isEditing ? 'Edit Job' : 'Post a New Job'}</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Job Title</label>
                    <input
                        type="text"
                        name="title"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Location</label>
                    <input
                        type="text"
                        name="location"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Salary Range</label>
                    <input
                        type="text"
                        name="salary"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.salary}
                        onChange={handleChange}
                        placeholder="e.g. $80k - $100k"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Skills (comma separated)</label>
                    <input
                        type="text"
                        name="skills"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="React, Node.js, AWS"
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Description</label>
                    <textarea
                        name="description"
                        rows="5"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    ></textarea>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    {isEditing ? 'Update Job' : 'Post Job'}
                </button>
            </form>
        </div>
    );
};

export default PostJob;
