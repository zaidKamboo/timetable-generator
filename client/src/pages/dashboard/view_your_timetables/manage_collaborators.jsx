import { useEffect, memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AiOutlineDelete } from 'react-icons/ai';
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';

import Footer from '../../../components/common/footer';
import Navbar from '../../../components/common/navbar';
import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import { fetchCollaborators } from '../../../store/slices/collaborators_slice';
import ManageAddCollabForm from '../../../components/dashboard/collaborator/manage_add_collab_form';
import { resetTimetable } from '../../../store/slices/timetable_slice';
import { removeCollaborator } from '../../../store/slices/collaborator_slice';
import { makeSelectCollaborators, makeSelectCollapsed, makeSelectDarkMode, makeSelectUser } from '../../../store/selectors';

const ManageCollaborators = () => {
    const { id: timetableId } = useParams();
    const collaborators = useSelector(makeSelectCollaborators);
    const user = useSelector(makeSelectUser);
    const darkMode = useSelector(makeSelectDarkMode);
    const collapsed = useSelector(makeSelectCollapsed);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => { !user?._id && navigate('/'); }, [user, navigate])

    useEffect(() => {
        dispatch(fetchCollaborators(timetableId));
        return () => dispatch(resetTimetable());
    }, [dispatch, timetableId]);

    const handleRemoveCollaborator = collaborator => {
        const confirm = window.confirm(`Do you really want to remove ${collaborator?.name}? This action cannot be reversed!`);
        if (confirm) dispatch(removeCollaborator(timetableId, collaborator?._id));
    };

    return (
        <div className={`flex flex-col min-h-screen ${darkMode ? 'dark' : ''}`}>
            <div className="flex-1 lg:flex dark:bg-gray-900">
                <Sidebar />
                <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                    <Navbar />
                    <main className={`p-4 flex-1 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-3xl font-bold text-cyan-950 dark:text-gray-200">Manage Collaborators</h1>
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="px-4 py-2 bg-cyan-800 text-white rounded-md hover:bg-cyan-950 dark:bg-blue-500 dark:hover:bg-blue-600"
                            >
                                Back to Dashboard
                            </button>
                        </div>
                        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg mb-8">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-cyan-950 dark:bg-gray-950">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-50 uppercase tracking-wider dark:text-gray-400">
                                                Name
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-50 uppercase tracking-wider dark:text-gray-400">
                                                Email
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-50 uppercase tracking-wider dark:text-gray-400">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                        {collaborators.length > 0 ? (
                                            collaborators.map((collaborator, index) => (
                                                <tr key={index} className="bg-white dark:bg-gray-800">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-300 flex items-center">
                                                        {collaborator.avatar ? (
                                                            <img src={collaborator.avatar} alt={collaborator.name} className="w-8 h-8 rounded-full mr-3" />
                                                        ) : (
                                                            <FaUserCircle className="w-8 h-8 text-gray-500 dark:text-gray-400 mr-3" />
                                                        )}
                                                        {collaborator.name}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                        {collaborator.email}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center space-x-4">
                                                        <button
                                                            onClick={() => handleRemoveCollaborator(collaborator)}
                                                            className="text-red-600 hover:text-red-900 dark:text-red-400 flex items-center justify-center"
                                                        >
                                                            <AiOutlineDelete size={20} />
                                                            <span className="ml-2">Remove</span>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="3" className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                                    No collaborators found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <ManageAddCollabForm />
                    </main>
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default memo(ManageCollaborators);
