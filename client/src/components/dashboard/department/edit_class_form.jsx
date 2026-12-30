import { memo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

import { makeSelectClass, makeSelectCourses, makeSelectDepartments } from '../../../store/selectors';
import { fetchDepartments, resetDepartments } from '../../../store/slices/departments_slice';
import { fetchCourses, resetCourses } from '../../../store/slices/courses_slice';
import { fetchClass, resetClass, updateClass } from '../../../store/slices/class_slice';

const EditClassForm = () => {
    const { id } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const departments = useSelector(makeSelectDepartments);
    const courses = useSelector(makeSelectCourses);
    const className = useSelector(makeSelectClass);
    const [filteredCourses, setFilteredCourses] = useState([...courses]);

    const [formData, setFormData] = useState({
        course: '',
        department: '',
        className: ''
    });

    useEffect(() => {
        dispatch(fetchDepartments());
        dispatch(fetchCourses());
        dispatch(fetchClass(id));
        return () => {
            dispatch(resetDepartments());
            dispatch(resetCourses());
            dispatch(resetClass());
        }
    }, [dispatch, id]);

    useEffect(() => {
        let c = courses.filter(c => c?.department?._id === formData.department);
        setFilteredCourses(c);
    }, [formData.department]);

    useEffect(() => {
        console.log(className);
        if (className) {
            setFormData({
                course: className?.course?._id || '',
                department: className?.department?._id || '',
                className: className.name
            });
            console.log(formData)
        }
    }, [className]);
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateClass(id, formData, navigate));
        console.log('Form Submitted:', formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-lg mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-cyan-950 dark:text-white mb-6 text-center">
                Update Course
            </h2>

            {/* Department Dropdown */}
            <div className="flex flex-col">
                <label
                    htmlFor="departmentId"
                    className="text-lg font-medium text-cyan-950 dark:text-white mb-2"
                >
                    Select Department
                </label>
                <select
                    id="departmentId"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 dark:text-white border border-cyan-950 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 dark:focus:ring-gray-400 focus:border-transparent outline-none transition duration-300"
                    required
                >
                    <option value="">Select a department</option>
                    {departments.map((department) => (
                        <option key={department._id} value={department._id}>
                            {department.name}
                        </option>
                    ))}
                </select>
            </div>
            {/* Course Dropdown */}
            <div className="flex flex-col">
                <label
                    htmlFor="courseId"
                    className="text-lg font-medium text-cyan-950 dark:text-white mb-2"
                >
                    Select Course
                </label>
                <select
                    id="courseId"
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 dark:text-white border border-cyan-950 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 dark:focus:ring-gray-400 focus:border-transparent outline-none transition duration-300"
                    required
                >
                    <option value="">Select a course</option>
                    {filteredCourses?.map(({ _id, name }) => (
                        <option key={_id} value={_id}>
                            {name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Class Name */}
            <div className="flex flex-col">
                <label
                    htmlFor="courseName"
                    className="text-lg font-medium text-cyan-950 dark:text-white mb-2"
                >
                    Class Name
                </label>
                <input
                    type="text"
                    id="className"
                    name="className"
                    value={formData.className}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 dark:text-white border border-cyan-950 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 dark:focus:ring-gray-400 focus:border-transparent outline-none transition duration-300"
                    placeholder="Enter course name"
                    required
                />
            </div>

            {/* Submit Button */}
            <div className="text-center">
                <button
                    type="submit"
                    className="px-6 py-3 bg-cyan-950 text-white font-semibold rounded-md shadow hover:bg-cyan-900 transition duration-300 focus:ring-2 focus:ring-cyan-500 dark:bg-gray-900 dark:hover:bg-gray-600 dark:focus:ring-gray-400 focus:outline-none"
                    style={{ width: 'fit-content' }}
                >
                    Update Course
                </button>
            </div>
        </form>
    );
};

export default memo(EditClassForm);
