import { memo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AiOutlineEdit, AiOutlineDelete, AiOutlineClockCircle, AiOutlineUserAdd, AiOutlineTeam } from 'react-icons/ai';
import { getUserTimetables } from '../../../store/slices/timetables_slice';
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

import Footer from '../../../components/common/footer';
import Navbar from '../../../components/common/navbar';
import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import { deleteTimetable, setTimetable } from '../../../store/slices/timetable_slice';
import { makeSelectCollapsed, makeSelectDarkMode, makeSelectTimetables, makeSelectUser } from '../../../store/selectors';

const ViewYourTimetables = () => {
    const timetables = useSelector(makeSelectTimetables);
    const user = useSelector(makeSelectUser);
    const darkMode = useSelector(makeSelectDarkMode);
    const collapsed = useSelector(makeSelectCollapsed);
    
    const dispatch = useDispatch();
    const navigate = useNavigate();


    useEffect(() => {
        if (user?.email) {
            dispatch(getUserTimetables(user?._id));
        } else {
            navigate('/');
        }
    }, [user, dispatch, navigate]);

    const handleDelete = id => {
        const confirmDelete = window.confirm("Are you sure you want to delete this timetable? This action cannot be undone.");
        if (confirmDelete) {
            dispatch(deleteTimetable(id));
        }
    };

    const renderCollaborators = collaborators =>
        collaborators.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
                {collaborators.map((collaborator, index) => (
                    <li key={index} className="flex items-center space-x-2">
                        {collaborator?.avatar ? (
                            <img src={collaborator.avatar} alt="avatar" className="w-6 h-6 rounded-full" />
                        ) : (
                            <FaUserCircle className="w-6 h-6 text-gray-500 dark:text-gray-400" />
                        )}
                        <span>{collaborator?.name?.split(" ")[0]}</span>
                    </li>
                ))}
            </ul>
        ) : (
            <span>No collaborators</span>
        );

    const renderActions = timetable => (
        <>
            <button
                onClick={() => {
                    dispatch(setTimetable(timetable));
                    navigate(`/dashboard/editTimetable/${timetable._id}`);
                }}
                className="text-cyan-800 hover:text-cyan-950 dark:text-blue-400 flex items-center justify-center"
            >
                <AiOutlineEdit size={20} />
                <span className="ml-2">Edit</span>
            </button>
            <button
                onClick={() => navigate(`/dashboard/viewYourTimetable/${timetable?._id}`)}
                className="text-cyan-500 hover:text-cyan-400 dark:text-cyan-400 flex items-center justify-center"
            >
                <AiOutlineClockCircle size={20} />
                <span className="ml-2">View</span>
            </button>
            {timetable?.createdBy === user?._id && (
                <>
                    <button
                        onClick={() => handleDelete(timetable._id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 flex items-center justify-center"
                    >
                        <AiOutlineDelete size={20} />
                        <span className="ml-2">Delete</span>
                    </button>
                    <button
                        onClick={() => {
                            dispatch(setTimetable(timetable));
                            navigate(`/dashboard/${timetable.collaborators.length > 0 ? 'manageCollaborators' : 'addCollaborators'}/${timetable._id}`);
                        }}
                        className="text-green-600 hover:text-green-900 dark:text-green-400 flex items-center justify-center"
                    >
                        {timetable.collaborators.length > 0 ? (
                            <>
                                <AiOutlineTeam size={20} />
                                <span className="ml-2">Manage Collaborators</span>
                            </>
                        ) : (
                            <>
                                <AiOutlineUserAdd size={20} />
                                <span className="ml-2">Add Collaborators</span>
                            </>
                        )}
                    </button>
                </>
            )}
        </>
    );

    return (
        <div className={`flex flex-col min-h-screen ${darkMode ? 'dark' : ''}`}>
            <div className={`flex-1 lg:flex dark:bg-gray-900 ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Sidebar />
                <div className={`flex-1 flex flex-col w-full ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
                    <Navbar />
                    <main className={`p-4 flex-1 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
                        <h1 className="text-3xl font-bold mb-4 text-cyan-950 dark:text-gray-200">Your Timetables</h1>
                        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-200 dark:bg-gray-950">
                                        <tr>
                                            {['Department - Class', 'Course Name', 'Collaborators', 'Actions'].map((header, idx) => (
                                                <th
                                                    key={idx}
                                                    className="px-6 py-3 text-left text-xs font-medium text-gray-950 uppercase tracking-wider dark:text-gray-400"
                                                >
                                                    {header}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                        {timetables.length > 0 ? (
                                            timetables.map((timetable, index) => (
                                                <tr key={index} className="bg-white dark:bg-gray-800">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-300">
                                                        {timetable?.departmentName?.name} - {timetable?.className?.name}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                        {timetable?.courseName?.name}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                        {renderCollaborators(timetable.collaborators)}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center space-x-4">
                                                        {renderActions(timetable)}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 text-center">
                                                    No timetables found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </main>
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default memo(ViewYourTimetables);
