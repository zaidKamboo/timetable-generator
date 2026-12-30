import { memo, useMemo } from 'react';
import { useSelector } from 'react-redux';

import { makeSelectTimetables } from '../../../store/selectors';

const UserTimetables = () => {
  const timetables = useSelector(makeSelectTimetables);

  const getNextClassDate = useMemo(() => (timeSlots) => {
    const now = new Date();
    let nextClassDate = null;

    Object.keys(timeSlots).forEach(day => {
      timeSlots[day].forEach(slot => {
        const [startHour, startMinute] = slot.startTime.split(':').map(Number);
        const classDate = new Date(now);
        classDate.setHours(startHour, startMinute, 0, 0);

        if (classDate > now && (!nextClassDate || classDate < nextClassDate)) {
          nextClassDate = classDate;
        }
      });
    });

    return nextClassDate;
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow mb-6">
      <h2 className="text-xl font-bold mb-4">Your Timetables</h2>
      <ul>
        {timetables.map(timetable => {
          const nextClassDate = getNextClassDate(timetable.timeSlots);
          return (
            <li key={timetable._id} className="mb-4 p-4 bg-gray-200 dark:bg-gray-900 rounded-lg">
              <h3 className="text-lg font-bold">{timetable.courseName?.name}</h3>
              <p className="text-sm">{timetable.className?.name}</p>
              <p className="text-sm">
                Next Class: {nextClassDate ? nextClassDate.toLocaleString() : 'No upcoming classes'}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default memo(UserTimetables);
