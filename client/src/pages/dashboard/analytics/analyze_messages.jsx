import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import Navbar from '../../../components/common/navbar';
import Footer from '../../../components/common/footer';
import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import { showAlert } from '../../../store/slices/alert_slice';
import { collapsedSidebarWidth, dangerAlert, DocTitle, unCollapsedSidebarWidth } from '../../../utils';
import { fetchMessages } from '../../../store/slices/messages_slice';
import { makeSelectCollapsed, makeSelectDarkMode, makeSelectMessages, makeSelectUser } from '../../../store/selectors';

const AnalyzeMessages = () => {
    const user = useSelector(makeSelectUser);
    const darkMode = useSelector(makeSelectDarkMode);
    const messages = useSelector(makeSelectMessages);
    const collapsed = useSelector(makeSelectCollapsed);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        try {
            if (!user?.email) navigate('/login');
            if (user?.role !== "admin") navigate("/dashboard");
            dispatch(fetchMessages());
            document.title = DocTitle + "Messages";
        } catch (error) {
            console.log(error);
            dispatch(showAlert(dangerAlert(error?.message)));
        }
    }, [user, dispatch, fetchMessages, navigate]);


    return (
        <div className="lg:flex dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`} >
                <Navbar />
                <main className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
                            <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">All Messages</h1>
                            <p className="text-gray-600 dark:text-gray-400">View details of all messages received.</p>
                        </div>

                        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-900">
                                    <tr className='bg-gray-200 dark:bg-gray-950'>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Message</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Received At</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200 dark:divide-gray-700">
                                    {messages.map(message => (
                                        <tr key={message._id}>
                                            <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white ${darkMode ? "bg-gray-900" : ""}`}>{message.name}</td>
                                            <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? "bg-gray-900" : ""} text-gray-500 dark:text-gray-400`}>{message.email}</td>
                                            <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? "bg-gray-900" : ""} text-gray-500 dark:text-gray-400`}>{message.message}</td>
                                            <td className={`px-6 py-4 whitespace-nowrap text-sm ${darkMode ? "bg-gray-900" : ""} text-gray-500 dark:text-gray-400`}>{new Date(message.createdAt).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default memo(AnalyzeMessages);
