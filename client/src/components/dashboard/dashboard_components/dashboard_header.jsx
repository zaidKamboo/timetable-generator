import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MdPerson, MdEmail, MdArrowForward } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

import { fetchProfile } from '../../../store/slices/profile_slice';
import { makeSelectDarkMode, makeSelectProfile, makeSelectUser } from '../../../store/selectors';

const DashboardHeader = () => {
    const user = useSelector(makeSelectUser);
    const darkMode = useSelector(makeSelectDarkMode);
    const profile = useSelector(makeSelectProfile);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    useEffect(() => {
        if (!user?.email) {
            navigate("/");
        } else {
            dispatch(fetchProfile(user?._id));
        }
        // return () => dispatch(resetProfile());
    }, [user, navigate, dispatch]);

    return (
        <header className={`m-6 mb-0 rounded-md p-6 sm-0:flex-col flex justify-between items-center shadow-lg ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-950'}`}>
            <div className="flex items-center space-x-4">
                <h1 className={`text-lg lg:text-xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Welcome back, <span className='font-semibold text-cyan-950 dark:text-blue-400'>{user?.name}</span> to your Dashboard
                </h1>
            </div>
            <div className={`p-8 rounded-lg shadow-md mx-auto my-10 w-full sm:max-w-md md:max-w-2/3 lg:max-w-1/2 xl:max-w-1/3 ${darkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-700'}`}>
                <h2 className={`text-3xl font-bold text-center mb-8 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>User Profile</h2>
                <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                        {profile?.avatar ? <img src={profile?.avatar} className="w-8 h-8 rounded-full " alt="User Avatar" />
                            :
                            <MdPerson className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-cyan-950'}`} />
                        }
                        <span className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{user.name}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <MdEmail className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-cyan-950'}`} />
                        <span className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{user.email}</span>
                    </div>
                </div>
            </div>
            <button
                onClick={() => navigate("/dashboard/profile")}
                className={`font-semibold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-opacity-75 transition duration-200 ease-in-out transform hover:scale-105 flex items-center space-x-2 ${darkMode ? 'bg-blue-400 hover:bg-blue-500 text-white focus:ring-blue-300' : 'bg-blue-500 hover:bg-cyan-950 text-white focus:ring-blue-400'
                    }`}
            >
                {profile?._id ?
                    <span>View Your Profile</span>
                    :
                    <span>Create Your Profile</span>
                }
                <MdArrowForward className="w-5 h-5" />
            </button>
        </header>
    );
};

export default memo(DashboardHeader);
