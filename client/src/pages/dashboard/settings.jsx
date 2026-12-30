import { memo, useEffect, useState } from 'react';
import { FaUser, FaCogs, FaBell } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { dangerAlert, DocTitle } from '../../utils';
import Sidebar from '../../components/dashboard/dashboard_components/sidebar';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import { showAlert } from "../../store/slices/alert_slice";
import { fetchSetting, updateSetting } from '../../store/slices/setting_slice';
import { makeSelectCollapsed, makeSelectSetting, makeSelectUser } from '../../store/selectors';

const Settings = () => {
    const user = useSelector(makeSelectUser);
    const setting = useSelector(makeSelectSetting);
    const collapsed = useSelector(makeSelectCollapsed);
    const [settings, setSettings] = useState({
        name: setting?.name || user?.name || '',
        email: setting?.email || user?.email || '',
        darkMode: setting?.darkMode || false,
        language: setting?.language || 'en',
        emailNotifications: setting?.emailNotifications || false,
        smsNotifications: setting?.smsNotifications || false,
    });
    
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const handleChange = e => {
        const { name, value, type, checked } = e.target;
        setSettings({
            ...settings,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = e => {
        e.preventDefault();
        try {
            const updatedSettings = { ...settings, user: user._id };
            dispatch(updateSetting(updatedSettings, navigate));
        } catch (error) {
            console.log(error)
            dispatch(showAlert(dangerAlert(error?.message)));
        }
    };

    useEffect(() => {
        if (!user?.email) {
            navigate("/");
        } else {
            document.title = DocTitle + "Settings";
            dispatch(fetchSetting(user?._id));
        }   
    }, [user, navigate, dispatch]);

    useEffect(() => {
        console.log(setting)
        setSettings(setting || {
            name: user?.name || '',
            email: user?.email || '',
            darkMode: false,
            language: 'en',
            emailNotifications: false,
            smsNotifications: false,
        });
    }, [setting])

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <main className="flex-grow bg-gray-100 dark:bg-gray-900 py-8 transition-colors duration-500">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h1 className="text-3xl font-bold text-cyan-950 dark:text-white mb-8">Settings</h1>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Profile Section */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 transition-colors duration-500">
                                <h2 className="text-xl font-semibold text-cyan-950 dark:text-white mb-4 flex items-center">
                                    <FaUser className="mr-2" /> Profile
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={settings?.name}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-300 px-4 py-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={settings?.email}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-300 px-4 py-2"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Preferences Section */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 transition-colors duration-500">
                                <h2 className="text-xl font-semibold text-cyan-950 dark:text-white mb-4 flex items-center">
                                    <FaCogs className="mr-2" /> Preferences
                                </h2>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Dark Mode</label>
                                        <input
                                            type="checkbox"
                                            name="darkMode"
                                            checked={settings?.darkMode}
                                            onChange={handleChange}
                                            className="focus:ring-indigo-500 h-5 w-5 text-indigo-600 border-gray-300 dark:border-gray-600 rounded transition duration-300"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Language</label>
                                        <select
                                            name="language"
                                            value={settings?.language}
                                            onChange={handleChange}
                                            className="mt-1 block w-full rounded-md bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-300 px-4 py-2"
                                        >
                                            <option value="en">English</option>
                                            <option value="es">Spanish</option>
                                            <option value="fr">French</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Notifications Section */}
                            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 transition-colors duration-500">
                                <h2 className="text-xl font-semibold text-cyan-950 dark:text-white mb-4 flex items-center">
                                    <FaBell className="mr-2" /> Notifications
                                </h2>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email Notifications</label>
                                        <input
                                            type="checkbox"
                                            name="emailNotifications"
                                            checked={settings?.emailNotifications}
                                            onChange={handleChange}
                                            className="focus:ring-indigo-500 h-5 w-5 text-indigo-600 border-gray-300 dark:border-gray-600 rounded transition duration-300"
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">SMS Notifications</label>
                                        <input
                                            type="checkbox"
                                            name="smsNotifications"
                                            checked={settings?.smsNotifications}
                                            onChange={handleChange}
                                            className="focus:ring-indigo-500 h-5 w-5 text-indigo-600 border-gray-300 dark:border-gray-600 rounded transition duration-300"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Save Button */}
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-cyan-900 hover:bg-cyan-950 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default memo(Settings);
