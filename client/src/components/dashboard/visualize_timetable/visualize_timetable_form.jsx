import { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { showAlert } from '../../../store/slices/alert_slice';
import { getTimetableByNames } from '../../../store/slices/timetable_slice';
import { warningAlert } from '../../../utils';
import { makeSelectClasses, makeSelectCourses, makeSelectDarkMode, makeSelectDepartments } from '../../../store/selectors';
import { hideToploadingBar, showToploadingBar } from '../../../store/slices/top_loading_bar_slice';
import { hideSpinner, showSpinner } from '../../../store/slices/spinner_slice';
import { fetchCourses, resetCourses } from '../../../store/slices/courses_slice';
import { fetchDepartments, resetDepartments } from '../../../store/slices/departments_slice';
import { fetchClasses } from '../../../store/slices/classes_slice';

const VisualizeTimetableForm = () => {
    const dispatch = useDispatch();
    const darkMode = useSelector(makeSelectDarkMode);
    const departments = useSelector(makeSelectDepartments);
    const courses = useSelector(makeSelectCourses);
    const classes = useSelector(makeSelectClasses);

    const [departmentName, setDepartmentName] = useState('');
    const [courseName, setCourseName] = useState('');
    const [year, setYear] = useState('');
    const [filteredDepartments, setFilteredDepartments] = useState([]);
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [filteredClasses, setFilteredClasses] = useState([]);

    useEffect(() => {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        dispatch(fetchDepartments());
        dispatch(fetchCourses());
        dispatch(fetchClasses());
        dispatch(hideToploadingBar());
        dispatch(hideSpinner());

        return () => {
            dispatch(resetCourses());
            dispatch(resetDepartments());
        };
    }, [dispatch]);

    // Filter departments (custom filter logic can be added here if needed)
    useEffect(() => {
        setFilteredDepartments(departments);  // For now, simply show all departments
    }, [departments]);

    // Filter courses when the department changes
    useEffect(() => {
        if (departmentName) {
            const filtered = courses.filter(course => course.department.name === departmentName);
            setFilteredCourses(filtered);
            setCourseName('');  // Reset course and class when department changes
            setYear('');
            setFilteredClasses([]);
        } else {
            setFilteredCourses([]);
        }
    }, [departmentName, courses]);

    // Filter classes when the course changes
    useEffect(() => {
        if (courseName) {
            const filtered = classes.filter(cls => cls.course.name === courseName);
            setFilteredClasses(filtered);
            setYear('');
        } else {
            setFilteredClasses([]);
        }
    }, [courseName, classes]);

    const handleSubmit = (e) => {
        e.preventDefault();
        let did = departments.filter(d => d.name === departmentName)[0]?._id;
        let cid = courses.filter(c => c.name === courseName && c.department.name === departmentName)[0]?._id;
        let clid = classes.filter(c => c.name === year && c.course.name === courseName && c.department.name === departmentName)[0]?._id;

        console.log(did, cid, clid)

        if (!departmentName || !courseName || !year) {
            dispatch(showAlert(warningAlert('All fields are required.')));
            return;
        }
        dispatch(getTimetableByNames(cid, did, clid));
    };

    return (
        <div className={`max-w-md mx-auto bg-white ${darkMode ? 'dark:bg-gray-800' : ''} shadow-md rounded-lg px-8 py-6 mt-8 sm:max-w-xl md:max-w-2xl`}>
            <h2 className={`text-2xl font-semibold ${darkMode ? 'text-gray-200' : 'text-cyan-950'} text-center mb-4`}>
                Please fill the following details to visualize a timetable
            </h2>
            <form onSubmit={handleSubmit}>
                {/* Department Dropdown */}
                <div className="mb-4">
                    <label htmlFor="departmentName" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm font-bold mb-2`}>
                        Department Name
                    </label>
                    <select
                        id="departmentName"
                        value={departmentName}
                        onChange={(e) => setDepartmentName(e.target.value)}
                        className={`appearance-none border rounded w-full py-2 px-3 ${darkMode ? 'text-gray-300 bg-gray-950' : 'text-gray-950 bg-white'} leading-tight focus:outline-none focus:shadow-outline`}
                    >
                        <option value="" disabled>Select Department</option>
                        {filteredDepartments?.map((dept, index) => (
                            <option key={index} value={dept.name}>
                                {dept.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Course Dropdown */}
                <div className="mb-4">
                    <label htmlFor="courseName" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm font-bold mb-2`}>
                        Course Name
                    </label>
                    <select
                        id="courseName"
                        value={courseName}
                        onChange={(e) => setCourseName(e.target.value)}
                        className={`appearance-none border rounded w-full py-2 px-3 ${darkMode ? 'text-gray-300 bg-gray-950' : 'text-gray-950 bg-white'} leading-tight focus:outline-none focus:shadow-outline`}
                        disabled={!departmentName}
                    >
                        <option value="" disabled>Select Course</option>
                        {filteredCourses?.map((course, index) => (
                            <option key={index} value={course?.name}>
                                {course.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Class Dropdown */}
                <div className="mb-4">
                    <label htmlFor="year" className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} text-sm font-bold mb-2`}>
                        Class
                    </label>
                    <select
                        id="year"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className={`appearance-none border rounded w-full py-2 px-3 ${darkMode ? 'text-gray-300 bg-gray-950' : 'text-gray-950 bg-white'} leading-tight focus:outline-none focus:shadow-outline`}
                        disabled={!courseName}
                    >
                        <option value="" disabled>Select Class</option>
                        {filteredClasses?.map((cls, index) => (
                            <option key={index} value={cls?.name}>
                                {cls.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Submit Button */}
                <div className="flex items-center justify-center mt-6">
                    <button
                        type="submit"
                        className={`bg-cyan-800 hover:bg-cyan-950 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${darkMode ? 'dark:bg-gray-900' : ''}`}
                    >
                        Submit
                    </button>
                </div>
            </form>
        </div>
    );
};

export default memo(VisualizeTimetableForm);
