import { memo, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { FaUserCircle, FaTimes } from 'react-icons/fa';

import { fetchUsersAndProfiles } from '../../../store/slices/users_slice';
import { addCollaborators } from '../../../store/slices/collaborators_slice';
import { makeSelectCollaborators, makeSelectDarkMode, makeSelectUser, makeSelectUsers } from '../../../store/selectors';

const ManageAddCollabForm = () => {
    const [selectedUsers, setSelectedUsers] = useState([]);
    const cuser = useSelector(makeSelectUser);
    const users = useSelector(makeSelectUsers);
    const collaborators = useSelector(makeSelectCollaborators);
    const [searchTerm, setSearchTerm] = useState('');
    const darkMode = useSelector(makeSelectDarkMode);
    const { id: timetableId } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        !cuser?._id && navigate('/');
        dispatch(fetchUsersAndProfiles());
    }, [cuser, navigate, dispatch]);

    const filteredUsers = users.filter(
        user =>
            (user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user?.email?.toLowerCase().includes(searchTerm.toLowerCase())) &&
            !collaborators.some(collab => collab._id === user._id) &&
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
        dispatch(addCollaborators(selectedUsers, timetableId, navigate))
    };

    return (
        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-cyan-950 dark:text-white">Add More Collaborators:</h2>
            <div className="mb-4">
                <input
                    type="text"
                    className={`w-full px-4 py-2 border ${darkMode ? 'border-gray-700 bg-gray-800 text-white' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    placeholder="Type username or email"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            {filteredUsers?.length > 0 && (
                <ul data-lenis-prevent className="border border-gray-300 dark:border-gray-700 rounded-md max-h-48 overflow-y-auto">
                    {filteredUsers?.map((user) => (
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
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
            {selectedUsers?.length > 0 && (
                <div className="mt-4">
                    <p className="mb-2 text-gray-900 dark:text-white">Selected Users:</p>
                    <div className="flex flex-wrap gap-2">
                        {selectedUsers.map((user) => (
                            <div key={user._id} className="flex items-center bg-gray-200 dark:bg-gray-600 rounded-full px-3 py-1">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full mr-2" />
                                ) : (
                                    <FaUserCircle className="w-6 h-6 text-gray-500 dark:text-gray-400 mr-2" />
                                )}
                                <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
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
    )
}

export default memo(ManageAddCollabForm);