import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { MapPin, DollarSign, Upload, CheckCircle, XCircle } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const [job, setJob] = useState(null);
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [applied, setApplied] = useState(false);
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await api.get(`/jobs/${id}`);
                setJob(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        const fetchApplications = async () => {
            if (user && user.role === 'recruiter') {
                try {
                    const res = await api.get(`/applications/job/${id}`);
                    setApplications(res.data);
                } catch (err) {
                    console.error(err);
                }
            }
        };

        fetchJob();
        fetchApplications();
    }, [id, user]);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleApply = async (e) => {
        e.preventDefault();
        if (!file) return;

        setUploading(true);
        try {
            const presignedRes = await api.post('/upload/presigned-url', {
                fileName: file.name,
                fileType: file.type,
            });

            const { url, key } = presignedRes.data;

            await fetch(url, {
                method: 'PUT',
                headers: {
                    'Content-Type': file.type,
                },
                body: file,
            });

            const resumeUrl = url.split('?')[0];

            await api.post('/applications', {
                job_id: job.id,
                resume_url: resumeUrl,
            });

            setApplied(true);
        } catch (err) {
            console.error(err);
            alert('Failed to apply');
        } finally {
            setUploading(false);
        }
    };

    const handleStatusUpdate = async (appId, newStatus) => {
        try {
            await api.put(`/applications/${appId}/status`, { status: newStatus });
            setApplications(applications.map(app =>
                app.id === appId ? { ...app, status: newStatus } : app
            ));
        } catch (err) {
            console.error(err);
            alert('Failed to update status');
        }
    };

    if (!job) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">{job.title}</h1>
                <div className="flex items-center text-gray-600 mb-4 space-x-6">
                    <span className="flex items-center"><MapPin className="h-5 w-5 mr-1" /> {job.location}</span>
                    <span className="flex items-center"><DollarSign className="h-5 w-5 mr-1" /> {job.salary}</span>
                </div>

                <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-2">Description</h3>
                    <p className="text-gray-600 whitespace-pre-line">{job.description}</p>
                </div>

                <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-2">Skills Required</h3>
                    <div className="flex flex-wrap gap-2">
                        {job.skills && job.skills.split(',').map((skill, index) => (
                            <span key={index} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
                                {skill.trim()}
                            </span>
                        ))}
                    </div>
                </div>

                {user && user.role === 'seeker' && !applied && (
                    <div className="border-t pt-6">
                        <h3 className="text-lg font-semibold mb-4">Apply for this Position</h3>
                        <form onSubmit={handleApply} className="flex items-end gap-4">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Resume (PDF)</label>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={handleFileChange}
                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={uploading}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 flex items-center"
                            >
                                {uploading ? 'Uploading...' : <><Upload className="mr-2 h-4 w-4" /> Apply Now</>}
                            </button>
                        </form>
                    </div>
                )}

                {user && user.role === 'seeker' && applied && (
                    <div className="bg-green-100 text-green-800 p-4 rounded-lg text-center">
                        You have successfully applied for this job!
                    </div>
                )}

                {!user && (
                    <div className="bg-gray-100 p-4 rounded-lg text-center">
                        Please <Link to="/login" className="text-indigo-600 font-semibold">login</Link> to apply.
                    </div>
                )}
            </div>

            {user && user.role === 'recruiter' && job.recruiter_id === user.id && (
                <div className="bg-white rounded-lg shadow-md p-8">
                    <h2 className="text-2xl font-bold mb-6">Applications ({applications.length})</h2>
                    {applications.length === 0 ? (
                        <p className="text-gray-500">No applications yet.</p>
                    ) : (
                        <div className="space-y-4">
                            {applications.map((app) => (
                                <div key={app.id} className="border rounded-lg p-4 flex justify-between items-center">
                                    <div>
                                        <h4 className="font-semibold">{app.applicant_name}</h4>
                                        <p className="text-sm text-gray-600">{app.applicant_email}</p>
                                        <p className="text-xs text-gray-500">Applied: {new Date(app.created_at).toLocaleDateString()}</p>
                                        <div className="mt-2">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    app.status === 'accepted' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                {app.status}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <a
                                            href={app.resume_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-indigo-600 hover:text-indigo-800 font-medium"
                                        >
                                            View Resume
                                        </a>
                                        {app.status === 'pending' && (
                                            <div className="flex space-x-2">
                                                <button onClick={() => handleStatusUpdate(app.id, 'accepted')} className="text-green-600 hover:text-green-800">
                                                    <CheckCircle className="h-6 w-6" />
                                                </button>
                                                <button onClick={() => handleStatusUpdate(app.id, 'rejected')} className="text-red-600 hover:text-red-800">
                                                    <XCircle className="h-6 w-6" />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default JobDetails;
