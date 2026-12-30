import { useSelector } from 'react-redux';
import { Bar } from 'react-chartjs-2';
import { makeSelectDarkMode, makeSelectTimetable } from '../../../../store/selectors';
import { memo } from 'react';

const SubjectDurationDistribution = () => {
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);

    if (!timetable || !timetable.days || !timetable.timeSlots) {
        return (
            <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg ${darkMode ? 'dark' : ''}`}>
                <h3 className={`text-xl font-semibold text-center ${darkMode ? 'text-gray-100' : 'text-gray-900'} mb-4`}>
                    Subject Duration Distribution
                </h3>
                <p className={`text-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    No timetable data found.
                </p>
            </div>
        );
    }

    const subjectDurations = {};

    Object.keys(timetable.timeSlots).forEach(day => {
        timetable.timeSlots[day]?.forEach(slot => {
            const duration = calculateDuration(slot.startTime, slot.endTime);
            if (!subjectDurations[slot.subject]) {
                subjectDurations[slot.subject] = 0;
            }
            subjectDurations[slot.subject] += duration;
        });
    });

    function calculateDuration(startTime, endTime) {
        const [startHour, startMinute] = startTime.split(':').map(Number);
        const [endHour, endMinute] = endTime.split(':').map(Number);
        const startTotalMinutes = startHour * 60 + startMinute;
        const endTotalMinutes = endHour * 60 + endMinute;
        return endTotalMinutes - startTotalMinutes;
    }

    const data = {
        labels: Object.keys(subjectDurations),
        datasets: [{
            label: 'Total Duration (minutes)',
            data: Object.values(subjectDurations),
            backgroundColor: darkMode ? 'rgba(75, 192, 192, 0.6)' : 'rgba(75, 192, 192, 0.6)',
            borderColor: darkMode ? 'rgba(75, 192, 192, 1)' : 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Subjects',
                    color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                },
                grid: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                },
                ticks: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                },
            },
            y: {
                title: {
                    display: true,
                    text: 'Total Duration (minutes)',
                    color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                },
                grid: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                },
                ticks: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                },
            },
        },
        plugins: {
            legend: {
                labels: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                },
            },
        },
    };

    return (
        <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg ${darkMode ? 'dark' : ''}`}>
            <h3 className={`text-xl font-semibold text-center ${darkMode ? 'text-gray-100' : 'text-gray-900'} mb-4`}>
                Subject Duration Distribution
            </h3>
            <div className="h-96">
                <Bar data={data} options={options} />
            </div>
        </div>
    );
};

export default memo(SubjectDurationDistribution);
