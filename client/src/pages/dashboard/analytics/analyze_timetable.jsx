import { memo, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Navbar from '../../../components/common/navbar';
import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import Footer from '../../../components/common/footer';
import { fetchTimetable, resetTimetable } from '../../../store/slices/timetable_slice';
import { DocTitle } from "../../../utils";
import AnalyzeTimetableComponent from '../../../components/dashboard/analytics/analyzeTimetable/analyzeTimetableComponent';
import TimeSlotsAnalysis from '../../../components/dashboard/analytics/analyzeTimetable/timeSlotsAnalysis';
import LectureDistributionData from '../../../components/dashboard/analytics/analyzeTimetable/lectureDistributionData';
import LectureDurationData from '../../../components/dashboard/analytics/analyzeTimetable/lectureDurationData';
import ClassroomUsageData from '../../../components/dashboard/analytics/analyzeTimetable/classroomUsageData';
import { makeSelectCollapsed, makeSelectDarkMode, makeSelectTimetable, makeSelectUser } from '../../../store/selectors';

const AnalyzeTimetablePage = () => {
    const { id } = useParams();
    const user = useSelector(makeSelectUser);
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);
    const collapsed = useSelector(makeSelectCollapsed);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        if (!user?.email) navigate("/");
        if (user?.role !== 'admin') navigate("/dashboard");
    }, [user, navigate]);

    useEffect(() => {
        document.title = DocTitle + "Analyze Timetables";
        dispatch(fetchTimetable(id));

        return () => {
            dispatch(resetTimetable());
        }
    }, [dispatch, id, user, navigate]);

    if (!timetable) {
        return <p>Loading...</p>;
    }

    return (
        <div className="lg:flex dark:bg-gray-900">
            <Sidebar />
            <div className={`w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <div className={`p-4 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
                    <h1 className="text-2xl font-bold mb-6">Timetable Details</h1>
                    <AnalyzeTimetableComponent />

                    <div className="rounded-lg shadow-md p-4 mb-4">
                        <div className="grid gap-4 lg:grid-cols-2">
                            <div className="w-full lg:col-span-1">
                                <TimeSlotsAnalysis />
                            </div>
                            <div className="w-full lg:col-span-1">
                                <LectureDistributionData />
                            </div>
                            <div className="w-full lg:col-span-1 lg:col-start-1">
                                <LectureDurationData />
                            </div>
                            <div className="w-full lg:col-span-1 lg:col-start-2">
                                <ClassroomUsageData />
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default memo(AnalyzeTimetablePage);
