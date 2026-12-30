// components/TimetablesPage.js
import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { fetchAllTimetables } from '../../../store/slices/timetables_slice';
import Footer from '../../../components/common/footer';
import Timetable from '../../../components/dashboard/view_timetables/tmetable';
import Navbar from '../../../components/common/navbar';
import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import { dangerAlert, DocTitle } from '../../../utils';
import { showAlert } from '../../../store/slices/alert_slice';
import { makeSelectCollapsed, makeSelectDarkMode, makeSelectTimetables, makeSelectUser } from '../../../store/selectors';

const AnalyzeTimetables = () => {
    const timetables = useSelector(makeSelectTimetables);
    const darkMode = useSelector(makeSelectDarkMode);
    const user = useSelector(makeSelectUser);
    const collapsed = useSelector(makeSelectCollapsed);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        if (!user?.email) navigate("/");
        if (user?.role !== 'admin') navigate('/dasboard');
        document.title = DocTitle + "Analyze Timetables";
        try {
            dispatch(fetchAllTimetables());
        } catch (error) {
            dispatch(showAlert(dangerAlert(error?.message)));
        }
    }, [dispatch, navigate, user, fetchAllTimetables]);

    return (
        <div className="lg:flex dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 flex flex-col ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}  >
                <Navbar />
                <div className={`p-4 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'} `}>
                    <h1 className="text-2xl font-bold mb-6">Analyze Timetables</h1>
                    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 gap-6">
                        {timetables.length === 0 ? (
                            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>No timetables available</p>
                        ) : (
                            timetables?.map((timetable, index) => (
                                <div key={index} className="flex flex-col" onClick={() => {
                                    navigate(`/dashboard/analytics/timetable/${timetable?._id}`)
                                }} >
                                    <div className={`rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-gray-200'} p-4 mb-4`}>
                                        <Timetable timetable={timetable} />
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default memo(AnalyzeTimetables);
