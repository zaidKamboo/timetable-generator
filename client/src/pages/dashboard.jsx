import { memo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '../components/dashboard/dashboard_components/dashboard_header';
import { DocTitle } from '../utils';
import Sidebar from '../components/dashboard/dashboard_components/sidebar';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from '../components/common/navbar';
import Footer from '../components/common/footer';
import { getUserTimetables, resetTimetables } from '../store/slices/timetables_slice';
import KeyMetrics from '../components/dashboard/dashboard_components/key_metrics';
import UserTimetables from '../components/dashboard/dashboard_components/user_timetables';
import Notifications from '../components/dashboard/dashboard_components/notifications';
import { makeSelectCollapsed, makeSelectDarkMode, makeSelectUser } from '../store/selectors';

const Dashboard = () => {
    const user = useSelector(makeSelectUser);
    const darkMode = useSelector(makeSelectDarkMode);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const collapsed = useSelector(makeSelectCollapsed);
    console.log(collapsed)

    useEffect(() => { !user?.name && navigate("/") }, [user, navigate]);

    useEffect(() => {
        document.title = DocTitle + "Dashboard";
        dispatch(getUserTimetables(user?._id));
        return () => dispatch(resetTimetables());
    }, [dispatch, getUserTimetables, user?._id]);

    return (
        <div className={`min-h-screen flex flex-col lg:flex-row ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <Sidebar />
            <div className={`flex-1  flex flex-col ${darkMode ? 'bg-gray-900' : 'bg-white'} ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <DashboardHeader />
                <main className={`flex-1 p-4 sm:p-6 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-800'}`}>
                    <KeyMetrics />
                    <UserTimetables />
                    <Notifications />
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default memo(Dashboard);
