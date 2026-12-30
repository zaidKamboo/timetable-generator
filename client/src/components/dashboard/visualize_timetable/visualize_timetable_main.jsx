import { useDispatch, useSelector } from 'react-redux';
import { memo } from 'react';

import AnalyzeTimetableComponent from '../analytics/analyzeTimetable/analyzeTimetableComponent';
import SubjectDistribution from './visualize_main_components/subject_distribution';
import ClassroomUsage from './visualize_main_components/classroom_usage';
import SessionsPerHour from './visualize_main_components/sessions_per_hour';
import SubjectDurationDistribution from './visualize_main_components/subject_duration_distribution';
import { resetTimetable } from '../../../store/slices/timetable_slice';
import { makeSelectTimetable } from '../../../store/selectors';

const VisualizeTimetableMain = () => {
    const timetable = useSelector(makeSelectTimetable);
    const dispatch = useDispatch();

    if (!timetable) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <p className="text-center text-gray-700 dark:text-gray-300">
                    No timetable found for {className} - {courseName} - {departmentName}.
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-6 w-full">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <h3 className="text-2xl font-semibold text-center text-cyan-950 dark:text-gray-100 mb-6">
                    Timetable Details
                </h3>

                {/* Timetable Analysis Section */}
                <div className="overflow-x-auto w-full mb-6">
                    <AnalyzeTimetableComponent />
                </div>

                {/* Grid for Different Analysis Components */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
                        <SubjectDistribution />
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
                        <ClassroomUsage />
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
                        <SessionsPerHour />
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
                        <SubjectDurationDistribution />
                    </div>
                </div>

                {/* Button to Visualize Another Timetable */}
                <div className="flex justify-center mt-8">
                    <button
                        onClick={() => dispatch(resetTimetable())}
                        className="bg-cyan-800 hover:bg-cyan-950 text-white font-bold py-2 px-6 rounded-lg focus:outline-none focus:shadow-outline"
                    >
                        Visualize another timetable
                    </button>
                </div>
            </div>
        </div>
    );
};

export default memo(VisualizeTimetableMain);
