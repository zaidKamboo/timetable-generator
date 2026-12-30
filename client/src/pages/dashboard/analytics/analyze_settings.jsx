import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bar, Doughnut } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';

import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import Navbar from '../../../components/common/navbar';
import Footer from '../../../components/common/footer';
import { fetchSettingAnalytics } from '../../../store/slices/analytics_slice';
import { makeSelectAnalytics, makeSelectCollapsed, makeSelectUser } from '../../../store/selectors';

const AnalyzeSettings = () => {
    const user = useSelector(makeSelectUser);
    const analyticsData = useSelector(makeSelectAnalytics || {});
    const collapsed = useSelector(makeSelectCollapsed);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user?._id) navigate("/");
        if (user?.role !== 'admin') navigate("/dashboard");
        dispatch(fetchSettingAnalytics())
    }, [user, navigate, dispatch]);

    if (!analyticsData) {
        return <div>Loading...</div>;
    }

    const notificationData = {
        labels: ['Email Notifications', 'SMS Notifications'],
        datasets: [
            {
                label: 'Notification Settings',
                data: [analyticsData.totalEmailNotificationsEnabled, analyticsData.totalSMSNotificationsEnabled],
                backgroundColor: ['#4BC0C0', '#FFCE56'],
                borderColor: ['#4BC0C0', '#FFCE56'],
                borderWidth: 1,
            },
        ],
    };

    const languageData = {
        labels: ['Languages'],
        datasets: [
            {
                label: 'Language Distribution',
                data: [analyticsData.totalLanguages?.length],
                backgroundColor: ['#36A2EB'],
                borderColor: ['#36A2EB'],
                borderWidth: 1,
            },
        ],
    };

    const darkModeData = {
        labels: ['Dark Mode', 'Light Mode'],
        datasets: [
            {
                label: 'Dark Mode Preference',
                data: [analyticsData.totalDarkModeEnabled, analyticsData.totalSettings - analyticsData.totalDarkModeEnabled],
                backgroundColor: ['#2B6CB0', '#F6E05E'],
                borderColor: ['#2B6CB0', '#F6E05E'],
                borderWidth: 1,
            },
        ],
    };

    const emailPreferenceData = {
        labels: ['Email Notifications'],
        datasets: [
            {
                label: 'Email Notifications Preference',
                data: [analyticsData.totalEmailNotificationsEnabled],
                backgroundColor: ['#6B46C1'],
                borderColor: ['#6B46C1'],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="lg:flex dark:bg-gray-800 min-h-screen">
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <div className="bg-white dark:bg-gray-900 shadow rounded-lg p-6 flex-grow">
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Settings Visualizations</h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4">
                                <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Notification Settings</h4>
                                <Doughnut data={notificationData} />
                            </div>
                            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4">
                                <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Language Preference</h4>
                                <Bar data={languageData} />
                            </div>
                            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4">
                                <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Dark Mode Preference</h4>
                                <Doughnut data={darkModeData} />
                            </div>
                            <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4">
                                <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Email Notifications Preference</h4>
                                <Bar data={emailPreferenceData} />
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default memo(AnalyzeSettings);
