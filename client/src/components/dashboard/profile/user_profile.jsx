import { memo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { MdAccessTime, MdNotifications, MdSubscriptions, MdEdit, MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

import { DocTitle } from '../../../utils';
import { showAlert } from '../../../store/slices/alert_slice';
import { hideToploadingBar, showToploadingBar } from '../../../store/slices/top_loading_bar_slice';
import { hideSpinner, showSpinner } from '../../../store/slices/spinner_slice';
import { makeSelectDarkMode, makeSelectProfile } from '../../../store/selectors';
import { deleteProfile } from '../../../store/slices/profile_slice';

const UserProfile = () => {
    const profile = useSelector(makeSelectProfile);
    const darkMode = useSelector(makeSelectDarkMode);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleEditProfile = () => navigate(`/dashboard/profile/editProfile/${profile?._id}`);

    const handleDeleteProfile = () => {
        const confirmDelete = window.confirm("Are you sure you want to delete your profile? This action cannot be undone.");
        if (confirmDelete) {
            try {
                dispatch(deleteProfile(profile._id, navigate));
            } catch (error) {
                console.error(error);
                dispatch(showAlert(dangerAlertCallback(error.message)));
            }
        }
    };

    useEffect(() => {
        dispatch(showToploadingBar())
        dispatch(showSpinner())
        document.title = DocTitle + "Profile";
        dispatch(hideToploadingBar())
        dispatch(hideSpinner())
    }, []);

    return (
        <div className={`p-6 ${darkMode ? 'dark' : ''}`}>
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <div className="flex flex-col items-center">
                    <img
                        src={profile.avatar || 'https://via.placeholder.com/150'}
                        alt="User Avatar"
                        className="w-32 h-32 rounded-full shadow-md"
                    />
                    <h1 className={`text-2xl font-bold mt-4 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
                        {profile.fullName}
                    </h1>
                    <p className={`text-lg ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                        {profile.email}
                    </p>
                </div>

                <div className="mt-6 space-y-4">
                    <div className="flex items-center space-x-4">
                        <MdAccessTime className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-cyan-950'}`} />
                        <span className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                            Timezone: {profile.timezone}
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <MdNotifications className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-cyan-950'}`} />
                        <span className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                            Timetable Reminders: {profile.notificationSettings.timetableReminders ? 'Enabled' : 'Disabled'}
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <MdSubscriptions className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-cyan-950'}`} />
                        <span className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                            Newsletter Subscribed: {profile.notificationSettings.newsletterSubscribed ? 'Yes' : 'No'}
                        </span>
                    </div>
                </div>

                <div className="mt-6 flex justify-center space-x-4">
                    <button
                        onClick={handleEditProfile}
                        className={`flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${darkMode ? 'bg-cyan-600 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500' : 'bg-cyan-800 hover:bg-cyan-950 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-950'}`}
                    >
                        <MdEdit className="mr-2" />
                        Edit Profile
                    </button>
                    <button
                        onClick={handleDeleteProfile}
                        className={`flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${darkMode ? 'bg-red-500 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'}`}
                    >
                        <MdDelete className="mr-2" />
                        Delete Profile
                    </button>
                </div>
            </div>
        </div>
    );
};

export default memo(UserProfile);
