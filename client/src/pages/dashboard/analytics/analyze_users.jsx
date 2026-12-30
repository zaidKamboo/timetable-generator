import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bar, Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import { useNavigate } from 'react-router-dom';

import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import Navbar from '../../../components/common/navbar';
import Footer from '../../../components/common/footer';
import { fetchUsers } from '../../../store/slices/users_slice';
import { DocTitle } from '../../../utils';
import { makeSelectCollapsed, makeSelectDarkMode, makeSelectUser, makeSelectUsers } from '../../../store/selectors';

const AnalyzeUsers = () => {
    const users = useSelector(makeSelectUsers);
    const darkMode = useSelector(makeSelectDarkMode);
    const user = useSelector(makeSelectUser);
    const collapsed = useSelector(makeSelectCollapsed);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role !== "admin") navigate("/dashboard");
        if (!user?.email) navigate("/");
        document.title = DocTitle + "Analyze Users";
        try {
            dispatch(fetchUsers());
        } catch (error) {
            console.error(error);
        }
    }, [dispatch, fetchUsers, navigate, user]);

    const totalUsers = users.length;
    const activeUsers = users.filter(user => user.isActive).length;
    const newUsers = users.filter(user => {
        const createdAt = new Date(user.createdAt);
        const today = new Date();
        return createdAt >= new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);
    }).length;

    const getWeeksFromUsers = users => {
        const weeks = {};
        const today = new Date();
        users.forEach(user => {
            const createdAt = new Date(user.createdAt);
            const weekNumber = Math.floor((today - createdAt) / (7 * 24 * 60 * 60 * 1000)); // Calculate week number
            weeks[weekNumber] = (weeks[weekNumber] || 0) + 1;
        });
        return weeks;
    };

    const weeks = getWeeksFromUsers(users);
    const userSignupData = {
        labels: Object.keys(weeks).map(week => `Week ${week}`),
        datasets: [
            {
                label: 'New Users',
                data: Object.values(weeks),
                backgroundColor: darkMode ? 'rgba(75, 192, 192, 0.6)' : 'rgba(54, 162, 235, 0.6)',
                borderColor: darkMode ? 'rgba(75, 192, 192, 1)' : 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
            },
        ],
    };

    const userDistributionData = {
        labels: ['Active Users', 'Inactive Users'],
        datasets: [
            {
                data: [activeUsers, totalUsers - activeUsers],
                backgroundColor: [
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                ],
                hoverBackgroundColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 99, 132, 1)',
                ],
            },
        ],
    };

    return (
        <div className="lg:flex dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-grow w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <div className={`p-4 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
                    <h1 className="text-2xl font-bold mb-6">User Analytics</h1>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        <div className={`p-4 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <h2 className="text-lg font-semibold">Total Users</h2>
                            <p className="text-3xl font-bold">{totalUsers}</p>
                        </div>
                        <div className={`p-4 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <h2 className="text-lg font-semibold">Active Users</h2>
                            <p className="text-3xl font-bold">{activeUsers}</p>
                        </div>
                        <div className={`p-4 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <h2 className="text-lg font-semibold">New Users (Last 7 Days)</h2>
                            <p className="text-3xl font-bold">{newUsers}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className={`p-4 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <h2 className="text-lg font-semibold mb-4">User Sign-ups</h2>
                            <Bar data={userSignupData} />
                        </div>
                        <div className={`p-4 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <h2 className="text-lg font-semibold mb-4">User Distribution</h2>
                            <Pie data={userDistributionData} />
                        </div>
                    </div>
                    <div className={`p-4 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                        <h2 className="text-lg font-semibold mb-4">User Details</h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                                <thead>
                                    <tr>
                                        <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-950">Name</th>
                                        <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-950">Email</th>
                                        <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-950">Status</th>
                                        <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-950">Created At</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user, index) => (
                                        <tr key={index}>
                                            <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-700 dark:text-gray-300">{user.name}</td>
                                            <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-700 dark:text-gray-300">{user.email}</td>
                                            <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-700 dark:text-gray-300">{user.isActive ? 'Active' : 'Inactive'}</td>
                                            <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-700 dark:text-gray-300">{new Date(user.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default memo(AnalyzeUsers);
