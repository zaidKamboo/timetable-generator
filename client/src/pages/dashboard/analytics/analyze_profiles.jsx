import { memo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Bar, Pie, Doughnut } from 'react-chartjs-2';
import { useNavigate } from 'react-router-dom';

import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import Navbar from '../../../components/common/navbar';
import Footer from '../../../components/common/footer';
import { DocTitle } from '../../../utils';
import { showAlert } from '../../../store/slices/alert_slice';
import { fetchProfileAnalytics } from '../../../store/slices/analytics_slice';
import { makeSelectAnalytics, makeSelectCollapsed, makeSelectUser } from '../../../store/selectors';

const AnalyzeProfiles = () => {
    const analytics = useSelector(makeSelectAnalytics);
    const user = useSelector(makeSelectUser);
    const collapsed = useSelector(makeSelectCollapsed);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        try {
            if (!user?._id) navigate("/");
            if (user?.role !== 'admin') navigate('/dashboard');
            document.title = DocTitle + "Analyze Profiles";
            dispatch(fetchProfileAnalytics());
        } catch (error) {
            console.log(error)
            dispatch(showAlert(dangerAlertCallback(error?.message)))
        }
    }, [dispatch, navigate, user, fetchProfileAnalytics]);

    const { profileCountByTimezone, avatarPresenceAnalysis, notificationSettingsAnalysis } = analytics;

    const timezoneChartData = {
        labels: profileCountByTimezone?.map(item => item.timezone),
        datasets: [{
            label: 'Profile Count',
            data: profileCountByTimezone?.map(item => item.count),
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
        }]
    };

    // Pie Chart - Avatar Presence Analysis
    const avatarPresenceChartData = {
        labels: ['With Avatar', 'Without Avatar'],
        datasets: [{
            label: 'Avatar Presence',
            data: [avatarPresenceAnalysis?.withAvatarCount || 0, avatarPresenceAnalysis?.withoutAvatarCount || 0],
            backgroundColor: ['#FF6384', '#36A2EB'],
            borderColor: ['#FF6384', '#36A2EB'],
            borderWidth: 1,
        }]
    };

    // Doughnut Chart - Notification Settings Analysis
    const notificationSettingsChartData = {
        labels: ['Timetable Reminders', 'Newsletter Subscribed'],
        datasets: [{
            label: 'Notification Settings',
            data: [notificationSettingsAnalysis?.timetableRemindersCount || 0, notificationSettingsAnalysis?.newsletterSubscribedCount || 0],
            backgroundColor: ['#FFCE56', '#4BC0C0'],
            borderColor: ['#FFCE56', '#4BC0C0'],
            borderWidth: 1,
        }]
    };

    return (
        <div className="lg:flex dark:bg-gray-800 min-h-screen">
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <div className="bg-white dark:bg-gray-900 shadow rounded-lg p-6 flex-grow">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Profiles Analysis</h2>

                    {/* Profile Count by Timezone (Bar Chart) */}
                    <div className="mb-8">
                        <h3 className="text-lg w-full text-center font-semibold mb-2 text-gray-900 dark:text-white">Profile Count by Timezone</h3>
                        <div className="w-full lg:w-1/2 mx-auto">
                            <Bar data={timezoneChartData} />
                        </div>
                    </div>

                    {/* Avatar Presence Analysis (Pie Chart) */}
                    <div className="mb-8">
                        <h3 className="text-lg w-full text-center font-semibold mb-2 text-gray-900 dark:text-white">Avatar Presence Analysis</h3>
                        <div className="flex justify-center">
                            <div className="w-1/2">
                                <Pie data={avatarPresenceChartData} />
                            </div>
                        </div>
                    </div>

                    {/* Notification Settings Analysis (Doughnut Chart) */}
                    <div className="mb-8">
                        <h3 className="text-lg w-full text-center font-semibold mb-2 text-gray-900 dark:text-white">Notification Settings Analysis</h3>
                        <div className="flex justify-center">
                            <div className="w-1/2">
                                <Doughnut data={notificationSettingsChartData} />
                            </div>
                        </div>
                    </div>

                </div>
                <Footer />
            </div>
        </div>
    );
};

export default memo(AnalyzeProfiles);
