import { memo, useMemo } from 'react';
import { useSelector } from 'react-redux';

import { makeSelectTimetables } from '../../../store/selectors';

const KeyMetrics = () => {
    const timetables = useSelector(makeSelectTimetables);
    const totalTimetables = useMemo(() => timetables.length, [timetables]);

    const calculateUpcomingClasses = useMemo(() => {
        const now = new Date();
        let upcomingClasses = 0;
        timetables.forEach(timetable => {
            Object.keys(timetable.timeSlots).forEach(day => {
                timetable.timeSlots[day].forEach(slot => {
                    const [startHour, startMinute] = slot.startTime.split(':').map(Number);
                    const classTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), startHour, startMinute);
                    if (classTime > now) {
                        upcomingClasses += 1;
                    }
                });
            });
        });

        return upcomingClasses;
    }, [timetables]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-2">Total Timetables</h2>
                <p className="text-3xl">{totalTimetables}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-2">Upcoming Classes</h2>
                <p className="text-3xl">{calculateUpcomingClasses}</p>
            </div>
        </div>
    );
};

export default memo(KeyMetrics);
