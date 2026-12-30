import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { memo } from 'react';

import { makeSelectAnalytics } from '../../../store/selectors';

const TotalCounts = () => {
    const analytics = useSelector(makeSelectAnalytics)
    console.log(analytics, "ANALYTICS")
    const navigate = useNavigate();
    return (
        <>
            <div className="bg-white dark:bg-gray-800 cursor-pointer shadow rounded-lg p-6" onClick={() => { navigate("/dashboard/analytics/timetables") }}>
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Total Timetables</h2>
                <p className="text-4xl font-semibold text-gray-900 dark:text-white">{analytics?.timetablesCount}</p>
            </div>

            <div className="bg-white dark:bg-gray-800 cursor-pointer shadow rounded-lg p-6" onClick={() => { navigate("/dashboard/analytics/users") }} >
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Total Users</h2>
                <p className="text-4xl font-semibold text-gray-900 dark:text-white">{analytics?.users}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 cursor-pointer shadow rounded-lg p-6" onClick={() => { navigate("/dashboard/analytics/messages") }} >
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Total Messages</h2>
                <p className="text-4xl font-semibold text-gray-900 dark:text-white">{analytics?.messagesCount}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 cursor-pointer shadow rounded-lg p-6" onClick={() => { navigate("/dashboard/analytics/testimonials") }} >
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Total Testimonials</h2>
                <p className="text-4xl font-semibold text-gray-900 dark:text-white">{analytics?.testimonialsCount}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 cursor-pointer shadow rounded-lg p-6" onClick={() => { navigate("/dashboard/analytics/profiles") }} >
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Total Profiles</h2>
                <p className="text-4xl font-semibold text-gray-900 dark:text-white">{analytics?.profilesCount}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 cursor-pointer shadow rounded-lg p-6" onClick={() => { navigate("/dashboard/analytics/settings") }} >
                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Total Settings</h2>
                <p className="text-4xl font-semibold text-gray-900 dark:text-white">{analytics?.settingsCount}</p>
            </div>
        </>
    )
}

export default memo(TotalCounts);