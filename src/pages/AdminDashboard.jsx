import React, { useState, useEffect } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { LogOut, Users, MessageSquare, LayoutDashboard } from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('applications');
    const [applications, setApplications] = useState([]);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Fetch Apps
                const appsQuery = query(collection(db, 'applications'), orderBy('submittedAt', 'desc'));
                const appSnapshot = await getDocs(appsQuery);
                setApplications(appSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));

                // Fetch Messages
                const msgQuery = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
                const msgSnapshot = await getDocs(msgQuery);
                setMessages(msgSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            } catch (error) {
                console.error("Error fetching admin data", error);
                // This will trigger if permissions fail or network error
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleLogout = async () => {
        await signOut(auth);
        navigate('/login');
    };

    const formatDate = (timestamp) => {
        if (!timestamp) return 'N/A';
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="min-h-screen bg-[#f4f6fc] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-8 flex flex-col sm:flex-row justify-between items-center border border-gray-100">
                    <div className="flex items-center mb-4 sm:mb-0">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg mr-4">
                            <LayoutDashboard className="w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-[#050a30]">Admin Dashboard</h1>
                            <p className="text-sm text-gray-500">Manage submissions and applications</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors font-medium"
                    >
                        <LogOut className="w-4 h-4 mr-2" /> Logout
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex space-x-4 mb-6">
                    <button
                        onClick={() => setActiveTab('applications')}
                        className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${activeTab === 'applications'
                                ? 'bg-[#050a30] text-white shadow-md'
                                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                            }`}
                    >
                        <Users className="w-5 h-5 mr-2" /> Job Applications
                    </button>
                    <button
                        onClick={() => setActiveTab('messages')}
                        className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${activeTab === 'messages'
                                ? 'bg-[#050a30] text-white shadow-md'
                                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                            }`}
                    >
                        <MessageSquare className="w-5 h-5 mr-2" /> Contact Messages
                    </button>
                </div>

                {/* Content Area */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    {loading ? (
                        <div className="p-12 text-center text-gray-500">
                            <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p>Loading data securely...</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            {activeTab === 'applications' && (
                                applications.length === 0 ? (
                                    <div className="p-12 text-center text-gray-500">No applications received yet.</div>
                                ) : (
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                                                <th className="px-6 py-4 font-semibold">Date</th>
                                                <th className="px-6 py-4 font-semibold">Name</th>
                                                <th className="px-6 py-4 font-semibold">Role</th>
                                                <th className="px-6 py-4 font-semibold">Email</th>
                                                <th className="px-6 py-4 font-semibold">LinkedIn</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {applications.map((app) => (
                                                <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 text-sm text-gray-500">{formatDate(app.submittedAt)}</td>
                                                    <td className="px-6 py-4 font-medium text-[#050a30]">{app.name}</td>
                                                    <td className="px-6 py-4"><span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">{app.role}</span></td>
                                                    <td className="px-6 py-4 text-blue-600 hover:underline"><a href={`mailto:${app.email}`}>{app.email}</a></td>
                                                    <td className="px-6 py-4 text-blue-600 hover:underline"><a href={app.linkedin} target="_blank" rel="noopener noreferrer">View Profile</a></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )
                            )}

                            {activeTab === 'messages' && (
                                messages.length === 0 ? (
                                    <div className="p-12 text-center text-gray-500">No messages received yet.</div>
                                ) : (
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
                                                <th className="px-6 py-4 font-semibold w-1/6">Date</th>
                                                <th className="px-6 py-4 font-semibold w-1/5">Sender</th>
                                                <th className="px-6 py-4 font-semibold w-1/5">Subject</th>
                                                <th className="px-6 py-4 font-semibold flex-1">Message</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {messages.map((msg) => (
                                                <tr key={msg.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                                    <td className="px-6 py-4 text-sm text-gray-500 align-top">{formatDate(msg.createdAt)}</td>
                                                    <td className="px-6 py-4 align-top">
                                                        <div className="font-medium text-[#050a30]">{msg.name}</div>
                                                        <div className="text-sm text-blue-600 hover:underline"><a href={`mailto:${msg.email}`}>{msg.email}</a></div>
                                                    </td>
                                                    <td className="px-6 py-4 font-medium text-gray-800 align-top">{msg.subject}</td>
                                                    <td className="px-6 py-4 text-sm text-gray-600 whitespace-pre-wrap">{msg.message}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )
                            )}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;
