import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { makeSelectClasses, makeSelectDarkMode } from '../../../store/selectors';
import { fetchClasses, resetClasses } from '../../../store/slices/classes_slice';
import { deleteClass } from '../../../store/slices/class_slice';

const ManageClassesMain = () => {
    const darkMode = useSelector(makeSelectDarkMode);
    const classes = useSelector(makeSelectClasses);
    console.log(classes);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchClasses());
        return () => dispatch(resetClasses());
    }, [dispatch]);

    const handleEditClass = (id) => {
        navigate('/dashboard/editClass/' + id);
    };

    const handleDeleteClass = (id) => {
        dispatch(deleteClass(id));
    };

    return (
        <div className={`max-w-7xl w-full ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <div className={`w-full bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6 ${darkMode ? 'dark' : ''}`}>
                <div className="w-full justify-between flex">
                    <h1 className="text-3xl font-bold mb-4 text-cyan-950 dark:text-white">Manage Classes</h1>
                    <div className="flex justify-start mb-4">
                        <Link
                            to="/dashboard/addClass"
                            className="bg-cyan-800 hover:bg-cyan-950 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Add New Class
                        </Link>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 bg-gray-300 dark:bg-gray-950">
                        <thead className={`bg-gray-200 dark:bg-gray-900`}>
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-950 dark:text-gray-300 uppercase tracking-wider">
                                    Class Name
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-950 dark:text-gray-300 uppercase tracking-wider">
                                    Course Name
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-950 dark:text-gray-300 uppercase tracking-wider">
                                    Department Name
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-950 dark:text-gray-300 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {classes?.map(({ _id, name, department, course }, index) => (
                                <tr key={index}>
                                    <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">{name}</td>
                                    <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">{course?.name}</td>
                                    <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">{department?.name}</td>
                                    <td className="px-4 py-4 text-sm font-medium">
                                        <button
                                            onClick={() => handleEditClass(_id)}
                                            className="text-blue-600 dark:text-blue-400 hover:underline"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteClass(_id)}
                                            className="ml-4 text-red-600 dark:text-red-400 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default memo(ManageClassesMain);
