import { useSelector } from 'react-redux';
import { FaUserCircle } from 'react-icons/fa';
import { memo } from 'react';
import { generateTextColor } from '../../../../utils';
import { makeSelectTimetable } from '../../../../store/selectors';

const AnalyzeTimetableComponent = () => {
    const timetable = useSelector(makeSelectTimetable);
    const { days, timeSlots, collaborators } = timetable;

    const getAllUniqueTimeSlots = () => {
        const allTimeSlots = days?.reduce((acc, day) => {
            const dayTimeSlots = timeSlots[day] || [];
            return acc.concat(dayTimeSlots.map(slot => slot.startTime + '-' + slot.endTime));
        }, []);
        return Array.from(new Set(allTimeSlots));
    };

    const uniqueTimeSlots = getAllUniqueTimeSlots();

    return (
        <div className="p-4 bg-white shadow-md mt-3 rounded-lg mb-4 dark:bg-gray-800 w-full">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="text-2xl font-bold text-cyan-950 dark:text-gray-200 mb-1">
                        {timetable.className?.name} - {timetable.departmentName?.name}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">{timetable?.courseName?.name}</p>
                </div>
                {timetable?.collaborators?.length > 0 &&
                    <div className="flex items-center collaborators">
                        <h3 className="text-gray-800 dark:text-gray-200 mr-2 font-bold">Collaborators:</h3>
                        <div className="flex items-center">
                            {collaborators?.map((collaborator, index) => (
                                <div title={collaborator?.name} key={index} className="relative flex items-center mr-3">
                                    {collaborator?.avatar === null ? (
                                        <FaUserCircle className="w-8 h-8 rounded-full mr-2 text-gray-400 dark:text-gray-600" />
                                    ) : (
                                        <img
                                            src={collaborator?.avatar || '<URL to placeholder image>'}
                                            alt={collaborator?.name}
                                            className="w-8 h-8 rounded-full mr-2"
                                        />
                                    )}
                                    <span className="absolute bottom-0 right-0 block w-2.5 h-2.5 bg-green-400 rounded-full border-white dark:border-gray-900 border-2"></span>
                                </div>
                            ))}
                        </div>
                    </div>
                }
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                    <thead>
                        <tr>
                            <th className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-950 dark:text-gray-300 bg-gray-200 dark:bg-gray-950">Time</th>
                            {days?.map((day, index) => (
                                <th key={index} className="py-2 px-4 border-b dark:border-gray-700 text-left text-gray-950 dark:text-gray-300 bg-gray-200 dark:bg-gray-950">{day}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {uniqueTimeSlots?.map((timeSlot, timeIndex) => (
                            <tr key={timeIndex} className={timeIndex % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'}>
                                <td className="py-2 px-4 border-b dark:border-gray-700 text-gray-700 dark:text-gray-300">{timeSlot}</td>
                                {days?.map((day, dayIndex) => {
                                    const dayTimeSlots = timeSlots[day] || [];
                                    const matchingSlot = dayTimeSlots.find(slot => (slot.startTime + '-' + slot.endTime) === timeSlot);
                                    return (
                                        <td key={dayIndex} className="py-2 px-4 border-b dark:border-gray-700 text-gray-700 dark:text-gray-300">
                                            {matchingSlot ? (
                                                <div>
                                                    <p className="font-semibold" style={{ color: generateTextColor(matchingSlot.subject) }}>{matchingSlot.subject}</p>
                                                    <p className="text-sm">{matchingSlot.classroom}</p>
                                                </div>
                                            ) : (
                                                <p className="text-sm text-gray-400">-</p>
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default memo(AnalyzeTimetableComponent);
