import { memo, useCallback, useEffect, useMemo } from 'react';
import 'chart.js/auto';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import Navbar from '../../../components/common/navbar';
import Footer from '../../../components/common/footer';
import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import { fetchAnalytics, resetAnalytics } from '../../../store/slices/analytics_slice';
import { showAlert } from '../../../store/slices/alert_slice';
import TotalCounts from '../../../components/dashboard/analytics/totalCounts';
import TimetableDistribution from '../../../components/dashboard/analytics/timetableDistribution';
import TimetableCreationTrend from '../../../components/dashboard/analytics/timetableCreationTrend';
import { dangerAlert, DocTitle, GET_ANALYTICS_ROUTE } from '../../../utils';
import UsersDistribution from '../../../components/dashboard/analytics/userDistribution';
import MessagesDistribution from '../../../components/dashboard/analytics/messagesDistribution';
import TestimonialsDistribution from '../../../components/dashboard/analytics/testimonialsDistribution';
import ProfilesDistribution from '../../../components/dashboard/analytics/profilesDistribution';
import SettingsDistribution from '../../../components/dashboard/analytics/settingsDistribution';
import { makeSelectCollapsed, makeSelectUser } from '../../../store/selectors';

const Analytics = () => {
    const user = useSelector(makeSelectUser);
    const collapsed = useSelector(makeSelectCollapsed);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user?.email) navigate("/login");
        if (user?.role !== "admin") navigate("/dashboard");
    }, [user, navigate]);

    useEffect(() => {
        document.title = DocTitle + "Analytics";
        try {
            dispatch(fetchAnalytics())
        } catch (error) {
            dispatch(showAlert(dangerAlert(error?.message)))
            console.log(error)
        }
        return () => {
            dispatch(resetAnalytics());
        }
    }, [fetchAnalytics, dispatch]);

    return (
        <div className='lg:flex dark:bg-gray-900'>
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <main className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 w-full">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6 ">
                            <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Analytics Dashboard</h1>
                            <p className="text-gray-600 dark:text-gray-400">Get insights into how your timetable generator is being used.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                            <TotalCounts />
                            <TimetableDistribution />
                            <UsersDistribution />
                            <MessagesDistribution />
                            <TestimonialsDistribution />
                            <ProfilesDistribution />
                            <SettingsDistribution />
                        </div>
                        <TimetableCreationTrend />
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default memo(Analytics);
