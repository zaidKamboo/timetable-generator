import { useState, useEffect, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { FaUserCircle, FaTimes } from 'react-icons/fa';

import { fetchUsersAndProfiles, resetUsers } from '../../../store/slices/users_slice';
import { fetchTimetable, resetTimetable } from '../../../store/slices/timetable_slice';
import { addCollaborators } from '../../../store/slices/collaborators_slice';
import { makeSelectDarkMode, makeSelectTimetable, makeSelectUser, makeSelectUsers } from '../../../store/selectors';

const AddCollaboratorsForm = () => {
    const { id: timetableId } = useParams();
    const [searchTerm, setSearchTerm] = useState('');
    const darkMode = useSelector(makeSelectDarkMode);
    const users = useSelector(makeSelectUsers);
    const cuser = useSelector(makeSelectUser);
    const timetable = useSelector(makeSelectTimetable);
    const [selectedUsers, setSelectedUsers] = useState([]);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => { !cuser?._id && navigate('/'); }, [cuser, navigate]);

    useEffect(() => {
        dispatch(fetchTimetable(timetableId));
        dispatch(fetchUsersAndProfiles())
        return () => {
            dispatch(resetUsers());
            dispatch(resetTimetable());
        };
    }, [fetchTimetable, fetchUsersAndProfiles]);

    const filteredUsers = users.filter(
        user =>
            (user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user?.email?.toLowerCase().includes(searchTerm.toLowerCase())) &&
            cuser?._id !== user?._id
    );

    const handleUserSelection = user => {
        setSelectedUsers(prevSelected => {
            if (prevSelected.some(u => u._id === user._id)) {
                return prevSelected.filter(u => u._id !== user._id);
            }
            return [...prevSelected, user];
        });
    };

    const handleRemoveUser = userId => {
        setSelectedUsers(prevSelected => prevSelected.filter(u => u._id !== userId));
    };

    const handleAddCollaborators = () => {
        if (selectedUsers.length === 0) return;
        else dispatch(addCollaborators(selectedUsers, timetableId, navigate));
    };

    return (
        <div className={`flex flex-col min-h-screen ${darkMode ? 'dark' : ''}`}>
            <div className="flex-1 lg:flex dark:bg-gray-900">
                <div className="flex-1 flex flex-col">
                    <main className={`p-4 flex-1 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
                        <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-200">Add Collaborator(s)</h1>

                        {/* Timetable Information */}
                        {timetable && (
                            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
                                <h2 className="text-2xl font-semibold mb-2">Timetable Information</h2>
                                <p>
                                    <strong>Course:</strong> {timetable?.courseName?.name}
                                </p>
                                <p>
                                    <strong>Year:</strong> {timetable?.className?.name}
                                </p>
                                <p>
                                    <strong>Department:</strong> {timetable.departmentName?.name}
                                </p>
                            </div>
                        )}

                        <div data-lenis-prevent className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg p-6">
                            <div className="mb-4">
                                <input
                                    type="text"
                                    className={`w-full px-3 py-2 border ${darkMode ? 'border-gray-700 bg-gray-800 text-white' : 'border-gray-300'} rounded-md`}
                                    placeholder="Type username or email"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            {filteredUsers?.length > 0 && (
                                <ul className="border border-gray-300 dark:border-gray-700 rounded-md max-h-48 overflow-y-auto">
                                    {filteredUsers?.map(user => (
                                        <li
                                            key={user._id}
                                            className={`flex items-center px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer ${selectedUsers.some((u) => u._id === user._id) ? 'bg-gray-200 dark:bg-gray-600' : ''}`}
                                            onClick={() => handleUserSelection(user)}
                                        >
                                            {user?.avatar ? (
                                                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full mr-3" />
                                            ) : (
                                                <FaUserCircle className="w-8 h-8 text-gray-500 dark:text-gray-400 mr-3" />
                                            )}
                                            <div>
                                                <p className="text-sm font-medium">{user.name}</p>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {selectedUsers?.length > 0 && (
                                <div className="mt-4">
                                    <p className="mb-2">Selected Users:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedUsers.map(user => (
                                            <div key={user._id} className="flex items-center bg-gray-200 dark:bg-gray-600 rounded-full px-3 py-1">
                                                {user?.avatar ? (
                                                    <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full mr-2" />
                                                ) : (
                                                    <FaUserCircle className="w-6 h-6 text-gray-500 dark:text-gray-400 mr-2" />
                                                )}
                                                <p className="text-sm font-medium">{user.name}</p>
                                                <FaTimes
                                                    className="w-4 h-4 ml-2 text-red-600 cursor-pointer"
                                                    onClick={() => handleRemoveUser(user._id)}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                                        onClick={handleAddCollaborators}
                                    >
                                        Add Collaborators
                                    </button>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default memo(AddCollaboratorsForm);
