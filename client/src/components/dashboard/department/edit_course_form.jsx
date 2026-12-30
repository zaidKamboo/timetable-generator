import { memo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

import { makeSelectCourse, makeSelectDepartments } from '../../../store/selectors';
import { updateCourse, fetchCourse } from '../../../store/slices/course_slice';
import { fetchDepartments } from '../../../store/slices/departments_slice';

const EditCourseForm = () => {
    const { id } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const departments = useSelector(makeSelectDepartments);
    const course = useSelector(makeSelectCourse);

    const [formData, setFormData] = useState({
        courseName: '',
        department: '',
    });

    // Fetch course and departments when component mounts
    useEffect(() => {
        dispatch(fetchDepartments());
        dispatch(fetchCourse(id));
    }, [dispatch, id]);

    // Update formData when course data is fetched
    useEffect(() => {
        if (course) {
            setFormData({
                courseName: course.name || '',
                department: course?.department?._id || '', // Set department to _id to match the dropdown value
            });
        }
    }, [course]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateCourse(id, formData, navigate));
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

            {/* Course Name */}
            <div className="flex flex-col">
                <label
                    htmlFor="courseName"
                    className="text-lg font-medium text-cyan-950 dark:text-white mb-2"
                >
                    Course Name
                </label>
                <input
                    type="text"
                    id="courseName"
                    name="courseName"
                    value={formData.courseName}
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

export default memo(EditCourseForm);
