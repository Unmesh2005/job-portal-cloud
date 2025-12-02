import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        skills: '',
        role: ''
    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                skills: user.skills || '',
                role: user.role || ''
            });
            // Fetch latest profile data
            fetchProfile();
        }
    }, [user]);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/auth/profile');
            setFormData({
                name: res.data.name,
                email: res.data.email,
                skills: res.data.skills || '',
                role: res.data.role
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put('/auth/profile', {
                name: formData.name,
                skills: formData.skills
            });
            setMessage('Profile updated successfully');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error(err);
            setMessage('Failed to update profile');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
            <h1 className="text-2xl font-bold mb-6">My Profile</h1>
            {message && (
                <div className={`p-3 rounded mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {message}
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Full Name</label>
                    <input
                        type="text"
                        name="name"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="w-full px-3 py-2 border rounded-lg bg-gray-100 cursor-not-allowed"
                        value={formData.email}
                        disabled
                    />
                    <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Role</label>
                    <input
                        type="text"
                        className="w-full px-3 py-2 border rounded-lg bg-gray-100 capitalize"
                        value={formData.role}
                        disabled
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Skills (comma separated)</label>
                    <textarea
                        name="skills"
                        rows="3"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="React, Node.js, Design..."
                    ></textarea>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    Update Profile
                </button>
            </form>
        </div>
    );
};

export default Profile;
