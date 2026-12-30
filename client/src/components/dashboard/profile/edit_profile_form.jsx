import { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { updateProfile } from '../../../store/slices/profile_slice';
import { showAlert } from '../../../store/slices/alert_slice';
import { showToploadingBar } from '../../../store/slices/top_loading_bar_slice';
import { showSpinner } from '../../../store/slices/spinner_slice';
import { makeSelectDarkMode, makeSelectProfile, makeSelectUser } from '../../../store/selectors';

const EditProfileForm = () => {
    const user = useSelector(makeSelectUser);
    const profile = useSelector(makeSelectProfile);
    const darkMode = useSelector(makeSelectDarkMode);
    const [formData, setFormData] = useState(profile?._id ? profile : {
        fullName: user?.name ? user?.name : '',
        email: user?.email ? user?.email : '',
        avatar: null,
        timezone: 'UTC',
        notificationSettings: {
            timetableReminders: false,
            newsletterSubscribed: false,
        }
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();


    useEffect(() => {
        !user?.email && navigate("/");
    }, [user]);

    const handleChange = e => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData(prevState => ({
                ...prevState,
                notificationSettings: {
                    ...prevState.notificationSettings,
                    [name]: checked
                }
            }));
        } else {
            setFormData(prevState => ({
                ...prevState,
                [name]: value
            }));
        }
    };

    const handleFileChange = e => {
        setFormData({
            ...formData,
            avatar: e.target.files[0],
        });

        const reader = new FileReader();
        reader.onload = () => {
            const previewImage = document.getElementById('preview-image');
            if (previewImage) {
                previewImage.src = reader.result;
            }
        };
        reader.readAsDataURL(e.target.files[0]);
    };

    const handleSubmit = e => {
        e.preventDefault();

        try {
            dispatch(showToploadingBar())
            dispatch(showSpinner())
            const formDataToSubmit = new FormData();
            formDataToSubmit.append('ful    lName', formData.fullName);
            formDataToSubmit.append('email', formData.email);
            formDataToSubmit.append('user', user?._id);
            formDataToSubmit.append('timezone', formData.timezone);
            formDataToSubmit.append('timetableReminders', formData.notificationSettings?.timetableReminders);
            formDataToSubmit.append('newsletterSubscribed', formData.notificationSettings?.newsletterSubscribed);
            if (formData.avatar instanceof File) {
                formDataToSubmit.append('avatar', formData.avatar);
            }
            dispatch(updateProfile(profile._id, formData, navigate))
        } catch (error) {
            dispatch(showAlert(dangerAlertCallback(error?.message)));
        }
    };


    return (
        <div className={`bg-gradient-to-br from-gray-200 via-cyan-300 to-gray-200 ${darkMode ? 'dark:from-gray-950 dark:via-cyan-950 dark:to-slate-950' : ''} min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 `}>
            <div className={`max-w-md w-full p-8 bg-white shadow-md rounded-lg ${darkMode ? ' bg-opacity-10' : 'bg-opacity-50'} backdrop-filter backdrop-blur-lg  `}>
                <div>
                    <h2 className={`mt-6 text-center text-3xl font-extrabold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Edit Your Profile </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="fullName" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                Full Name
                            </label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                required
                                className={`appearance-none rounded-md relative block w-full px-3 py-2 border ${darkMode ? 'bg-transparent border-cyan-200 text-white focus:outline-none focus:border-cyan-500' : 'border-gray-300 placeholder-gray-500 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500'}`}
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className={`appearance-none rounded-md relative block w-full px-3 py-2 border ${darkMode ? 'bg-transparent border-cyan-200 text-white focus:outline-none focus:border-cyan-500' : 'border-gray-300 placeholder-gray-500 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500'}`}
                                placeholder="Email address"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label htmlFor="avatar" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                Avatar
                            </label>
                            <input
                                id="avatar"
                                name="avatar"
                                type="file"
                                className={`appearance-none rounded-md relative block w-full px-3 py-2 border ${darkMode ? 'bg-transparent border-cyan-200 text-white focus:outline-none focus:border-cyan-500' : 'border-slate-950 placeholder-gray-500 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500'}`}
                                onChange={handleFileChange}
                            />
                            <div className="flex my-5 justify-evenly">
                                {formData?.avatar !== profile?.avatar && (
                                    <div className={`block  text-xl font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Avatar Preview
                                        <img
                                            id="preview-image"
                                            src=""
                                            alt="Avatar Preview"
                                            className="w-32 h-32 rounded-full shadow-md"
                                            style={{ maxWidth: '100%', maxHeight: '200px' }}
                                        />
                                    </div>
                                )}
                                {profile?.avatar && <div className={`block  text-xl font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                    Current Avatar
                                    <img
                                        src={profile.avatar}
                                        alt="User Avatar"
                                        className="w-32 h-32 rounded-full shadow-md"
                                        style={{ maxWidth: '100%', maxHeight: '200px' }}
                                    />
                                </div>}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="timezone" className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                Timezone
                            </label>
                            <select
                                id="timezone"
                                name="timezone"
                                className={`appearance-none rounded-md relative block w-full px-3 py-2 border ${darkMode ? 'bg-transparent border-cyan-200 text-white focus:outline-none focus:border-cyan-500' : 'border-gray-300 placeholder-gray-500 text-gray-900 focus:ring-indigo-500 focus:border-indigo-500'}`}
                                value={formData.timezone}
                                onChange={handleChange}
                            >
                                <option className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'}`} value="UTC">UTC</option>
                                <option className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'}`} value="PST">PST</option>
                                <option className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'}`} value="EST">EST</option>
                                <option className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'}`} value="CST">CST</option>
                                {/* Add other timezones as needed */}
                            </select>
                        </div>
                        <div className="flex items-center">
                            <input
                                id="timetableReminders"
                                name="timetableReminders"
                                type="checkbox"
                                className={`h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded ${darkMode ? 'text-cyan-900 focus:ring-cyan-500' : 'focus:ring-indigo-500'}`}
                                checked={formData.notificationSettings.timetableReminders}
                                onChange={handleChange}
                            />
                            <label htmlFor="timetableReminders" className={`ml-2 block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                Receive timetable reminders
                            </label>
                        </div>
                        <div className="flex items-center">
                            <input
                                id="newsletterSubscribed"
                                name="newsletterSubscribed"
                                type="checkbox"
                                className={`h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded ${darkMode ? 'text-cyan-900 focus:ring-cyan-500' : 'focus:ring-indigo-500'}`}
                                checked={formData.notificationSettings.newsletterSubscribed}
                                onChange={handleChange}
                            />
                            <label htmlFor="newsletterSubscribed" className={`ml-2 block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                Subscribe to newsletter
                            </label>
                        </div>
                    </div>
                    <div className="mt-6">
                        <button
                            type="submit"
                            className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${darkMode ? 'bg-cyan-500 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500' : 'bg-cyan-800 hover:bg-cyan-950 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyna-950'}`}
                        > Update Profile
                        </button>
                    </div>
                </form>
            </div >
        </div >
    );
};

export default memo(EditProfileForm);
