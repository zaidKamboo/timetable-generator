import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

import Footer from '../../components/common/footer';
import Navbar from '../../components/common/navbar';
import Sidebar from '../../components/dashboard/dashboard_components/sidebar';
import { makeSelectCollapsed, makeSelectUser } from '../../store/selectors';
import { DocTitle } from "../../utils";
import { resetDepartment } from '../../store/slices/department_slice';
import EditCourseForm from '../../components/dashboard/department/edit_course_form';
import { fetchCourse } from '../../store/slices/course_slice';
import { fetchDepartments } from '../../store/slices/departments_slice';

const EditCourse = () => {
    const { id } = useParams();
    const user = useSelector(makeSelectUser);
    const collapsed = useSelector(makeSelectCollapsed);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user?.email) navigate("/login");
        if (user?.role !== "admin") navigate("/dashboard");
        document.title = DocTitle + "Add Department";
    }, [user, navigate]);

    useEffect(() => {
        dispatch(fetchDepartments());
        dispatch(fetchCourse(id));
        return () => dispatch(resetDepartment());
    }, [])

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-11 ">
                        <EditCourseForm />
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default memo(EditCourse);