import { useEffect, useState, memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { showAlert } from '../../../store/slices/alert_slice';
import { makeSelectDarkMode, makeSelectDepartments, makeSelectCourses } from '../../../store/selectors';
import { fetchDepartments, resetDepartments } from '../../../store/slices/departments_slice';
import { fetchCourses, resetCourses } from '../../../store/slices/courses_slice';
// import { addClass } from '../../../store/slices/class_slice';
import { showSpinner, hideSpinner } from '../../../store/slices/spinner_slice';
import { warningAlert } from '../../../utils';
import { hideToploadingBar, showToploadingBar } from '../../../store/slices/top_loading_bar_slice';
import { addClass } from '../../../store/slices/class_slice';
import { useNavigate } from 'react-router-dom';

const AddClassForm = () => {
    const darkMode = useSelector(makeSelectDarkMode);
    const departments = useSelector(makeSelectDepartments);
    const courses = useSelector(makeSelectCourses);
    const [className, setClassName] = useState('');
    const [department, setDepartment] = useState('');
    const [course, setCourse] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        dispatch(fetchCourses());
        dispatch(fetchDepartments());
        dispatch(hideToploadingBar());
        dispatch(hideSpinner());
        return () => {
            dispatch(resetCourses());
            dispatch(resetDepartments())
        }
    }, []);

    useEffect(() => {
        if (department) {
            const filtered = courses.filter(course => course.department._id === department);
            console.log(courses, filtered, department, departments)

            setFilteredCourses(filtered);
        } else {
            setFilteredCourses([]);
        }
    }, [department, courses]);

    
    useEffect(() => {
        let c = courses.filter(c => c?.department?._id === department);
        setFilteredCourses(c);
    }, [department]);


    const handleSubmit = e => {
        e.preventDefault();
        if (!className || !department || !course) {
            dispatch(showAlert(warningAlert('All fields are required.')));
            return;
        }
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        const data = { departmentId: department, courseId: course, class: className };
        dispatch(addClass(data, navigate));
        dispatch(hideToploadingBar());
        dispatch(hideSpinner());
    };

    return (
        <div className={`max-w-lg mx-auto bg-white ${darkMode ? 'dark:bg-gray-800' : ''} shadow-md rounded-lg px-8 py-6 mt-8`}>
            <h2 className={`text-2xl font-semibold ${darkMode ? 'text-gray-200' : 'text-cyan-950'} text-center mb-6`}>
                Add a New Class
            </h2>
            <form onSubmit={handleSubmit}>
                {/* Department Dropdown */}
                <div className="mb-4">
                    <label htmlFor="department" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm font-bold mb-2`}>
                        Department
                    </label>
                    <select
                        id="department"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className={`appearance-none border rounded w-full py-2 px-3 ${darkMode ? 'text-gray-300 bg-gray-950' : 'text-gray-950 bg-white'} leading-tight focus:outline-none focus:shadow-outline`}
                        required
                    >
                        <option value="" disabled>Select Department</option>
                        {departments.map((dept) => (
                            <option key={dept._id} value={dept._id}>
                                {dept.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Course Dropdown */}
                <div className="mb-4">
                    <label htmlFor="course" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm font-bold mb-2`}>
                        Course
                    </label>
                    <select
                        id="course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className={`appearance-none border rounded w-full py-2 px-3 ${darkMode ? 'text-gray-300 bg-gray-950' : 'text-gray-950 bg-white'} leading-tight focus:outline-none focus:shadow-outline`}
                        required
                    >
                        <option value="" disabled>Select Course</option>
                        {filteredCourses.map((course) => (
                            <option key={course._id} value={course._id}>
                                {course.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Class Name */}
                <div className="mb-4">
                    <label htmlFor="className" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm font-bold mb-2`}>
                        Class Name
                    </label>
                    <input
                        type="text"
                        id="className"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        className={`appearance-none border rounded w-full py-2 px-3 ${darkMode ? 'text-gray-300 bg-gray-950' : 'text-gray-950 bg-white'} leading-tight focus:outline-none focus:shadow-outline`}
                        placeholder="Enter class name"
                        required
                    />
                </div>

                {/* Submit Button */}
                <div className="flex items-center justify-center mt-6">
                    <button
                        type="submit"
                        className={`bg-cyan-800 hover:bg-cyan-950 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${darkMode ? 'dark:bg-gray-900' : ''}`}
                    >
                        Add Class
                    </button>
                </div>
            </form>
        </div>
    );
};

export default memo(AddClassForm);
