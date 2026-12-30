import { memo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { DocTitle } from '../../utils';
import Sidebar from '../../components/dashboard/dashboard_components/sidebar';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import EditTimetableForm from '../../components/dashboard/edit_timetable/edit_timetable_form';
import { makeSelectCollapsed, makeSelectUser } from '../../store/selectors';

const EditTimetable = () => {
    const user = useSelector(makeSelectUser);
    const collapsed = useSelector(makeSelectCollapsed);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    useEffect(() => {
        if (!user?.email) navigate("/");
        document.title = DocTitle + "Edit Timetable";
    }, [navigate, user]);

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <header className="m-4 rounded-full bg-cyan-950 dark:bg-[#010409]  p-6 shadow-md flex justify-between items-center">
                    <h1 className="text-white  text-center w-full text-xl lg:text-2xl">Edit Timetable</h1>
                </header>
                <main className="flex-1 p-4 sm:p-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                        <EditTimetableForm />
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default memo(EditTimetable);
