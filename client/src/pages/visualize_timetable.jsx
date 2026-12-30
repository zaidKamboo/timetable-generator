import { memo, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import VisualizeTimetableForm from "../components/dashboard/visualize_timetable/visualize_timetable_form";
import VisualizeTimetableMain from "../components/dashboard/visualize_timetable/visualize_timetable_main";
import { DocTitle } from '../utils';
import Sidebar from '../components/dashboard/dashboard_components/sidebar';
import Navbar from '../components/common/navbar';
import Footer from '../components/common/footer';
import { makeSelectCollapsed, makeSelectTimetable, makeSelectUser } from '../store/selectors';

const VisualizeTimetable = () => {
    const timetable = useSelector(makeSelectTimetable);
    const user = useSelector(makeSelectUser);
    const collapsed = useSelector(makeSelectCollapsed);

    const navigate = useNavigate();

    useEffect(() => {
        if (!user?.email) navigate("/");
        document.title = DocTitle + "Visualize Timetable"
    }, [user])
    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`} >
                <div className="lg:min-h-[90.6vh]">
                    <Navbar />
                    {timetable?._id ? <VisualizeTimetableMain /> : <VisualizeTimetableForm />}
                </div>
                <Footer />
            </div>
        </div>
    )
}

export default memo(VisualizeTimetable);