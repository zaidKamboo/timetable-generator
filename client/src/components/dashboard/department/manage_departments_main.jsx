import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

import { makeSelectDarkMode, makeSelectDepartments } from '../../../store/selectors';
import { fetchDepartments, resetDepartments } from '../../../store/slices/departments_slice';
import { deleteDepartment } from '../../../store/slices/department_slice';

const ManageDepartmentsMain = () => {
    const darkMode = useSelector(makeSelectDarkMode);
    const departments = useSelector(makeSelectDepartments);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchDepartments());
        return () => dispatch(resetDepartments());
    }, [dispatch]);

    const handleEditDepartment = (id) => {
        navigate('/dashboard/editDepartment/' + id);
    };

    const handleDeleteDepartment = (id) => dispatch(deleteDepartment(id))

    return (
        <div className={`max-w-7xl w-full ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <div className={`w-full bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6 ${darkMode ? 'dark' : ''}`}>
                <div className="w-full justify-between flex">

                    <h1 className="text-3xl font-bold mb-4 text-cyan-950 dark:text-white">Manage Departments</h1>
                    <div className="flex justify-start mb-4">
                        <Link
                            to="/dashboard/addDepartment"
                            className="bg-cyan-800 hover:bg-cyan-950 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Add New Department
                        </Link>
                    </div>
                </div>

                <div className="overflow-x-auto ">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 bg-gray-50 dark:bg-gray-950">
                        <thead className={`bg-zinc-300 dark:bg-gray-900`}>
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-balck dark:text-gray-300 uppercase tracking-wider">Department Name</th>
                                <th className="px-4 py-3 text-left text-xs font-medium text-balck dark:text-gray-300 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {departments.map((department) => (
                                <tr key={department._id}>
                                    <td className="px-4 py-4 text-sm font-medium text-gray-900 dark:text-white">{department.name}</td>
                                    <td className="px-4 py-4 text-sm font-medium">
                                        <button
                                            onClick={() => handleEditDepartment(department._id)}
                                            className="text-blue-600 dark:text-blue-400 hover:underline"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteDepartment(department._id)}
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

export default memo(ManageDepartmentsMain);
