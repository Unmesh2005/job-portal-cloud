import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { PlusCircle, FileText, Trash2, Edit } from 'lucide-react';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [items, setItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, [user.role]);

    const fetchData = async () => {
        try {
            const endpoint = user.role === 'recruiter' ? '/jobs/my-jobs' : '/applications/my-applications';
            const res = await api.get(endpoint);
            setItems(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            try {
                await api.delete(`/jobs/${id}`);
                setItems(items.filter(item => item.id !== id));
            } catch (err) {
                console.error(err);
                alert('Failed to delete job');
            }
        }
    };

    const handleEdit = (job) => {
        navigate('/post-job', { state: { job } });
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    {user.role === 'recruiter' ? 'Recruiter Dashboard' : 'My Applications'}
                </h1>
                {user.role === 'recruiter' && (
                    <Link to="/post-job" className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-indigo-700">
                        <PlusCircle className="mr-2 h-5 w-5" /> Post New Job
                    </Link>
                )}
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                {items.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        {user.role === 'recruiter' ? 'You haven\'t posted any jobs yet.' : 'You haven\'t applied to any jobs yet.'}
                    </div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    {user.role === 'recruiter' ? 'Job Title' : 'Job Title'}
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    {user.role === 'recruiter' ? 'Location' : 'Status'}
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {items.map((item) => (
                                <tr key={item.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-gray-900">
                                            {user.role === 'recruiter' ? item.title : item.job_title}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {user.role === 'recruiter' ? (
                                            <div className="text-sm text-gray-500">{item.location}</div>
                                        ) : (
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    item.status === 'accepted' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {item.status}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(item.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        {user.role === 'recruiter' ? (
                                            <div className="flex justify-end items-center space-x-4">
                                                <Link to={`/jobs/${item.id}`} className="text-indigo-600 hover:text-indigo-900">View</Link>
                                                <button onClick={() => handleEdit(item)} className="text-blue-600 hover:text-blue-900">
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        ) : (
                                            <a href={item.resume_url} target="_blank" rel="noreferrer" className="text-indigo-600 hover:text-indigo-900 flex items-center justify-end">
                                                <FileText className="h-4 w-4 mr-1" /> Resume
                                            </a>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
