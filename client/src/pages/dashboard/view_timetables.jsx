import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Timetable from '../../components/dashboard/view_timetables/tmetable';
import { useNavigate } from 'react-router-dom';
import { DocTitle } from '../../utils';
import Navbar from '../../components/common/navbar';
import Footer from '../../components/common/footer';
import Sidebar from '../../components/dashboard/dashboard_components/sidebar';
import { fetchAllTimetables, resetTimetables } from '../../store/slices/timetables_slice';
import { makeSelectCollapsed, makeSelectDarkMode, makeSelectTimetables, makeSelectUser } from '../../store/selectors';

const ViewTimetables = () => {
    const user = useSelector(makeSelectUser);
    const timetables = useSelector(makeSelectTimetables);
    const darkMode = useSelector(makeSelectDarkMode);
    const collapsed = useSelector(makeSelectCollapsed);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => { !user?.email && navigate("/"); }, [user, navigate]);

    useEffect(() => {
        document.title = DocTitle + "View Timetables";
        dispatch(fetchAllTimetables());
        return () => dispatch(resetTimetables());
    }, [fetchAllTimetables, dispatch]);
    return (
        <div className="lg:flex dark:bg-gray-900">
            <Sidebar />
            <div className={`${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'} w-full ${darkMode ? 'bg-gray-900' : 'bg-white'}`} >
                <Navbar />
                <div className={`p-4 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
                    <h1 className="text-2xl text-cyan-950 dark:text-white font-bold mb-6">View Timetables</h1>
                    <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 gap-6">
                        {timetables.length === 0 ? (
                            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>No timetables available</p>
                        ) : (
                            timetables?.map((timetable, index) => (
                                <div key={index} className="flex flex-col">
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

export default memo(ViewTimetables);
