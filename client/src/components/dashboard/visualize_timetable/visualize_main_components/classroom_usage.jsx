import { Chart, registerables } from 'chart.js';
import { Scatter } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import { useSelector } from 'react-redux';
import { memo } from 'react';

import { makeSelectDarkMode, makeSelectTimetable } from '../../../../store/selectors';

Chart.register(...registerables);

const ClassroomUsage = () => {
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);

    if (!timetable || !timetable.days || !timetable.timeSlots) {
        return (
            <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg ${darkMode ? 'dark' : ''}`}>
                <h3 className={`text-xl font-semibold text-center ${darkMode ? 'text-gray-100' : 'text-gray-900'} mb-4`}>
                    Classroom Usage Heatmap
                </h3>
                <p className={`text-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    No timetable data found.
                </p>
            </div>
        );
    }

    const heatmapData = [];
    timetable.days.forEach(day => {
        timetable.timeSlots[day]?.forEach(slot => {
            const [startHour, startMinute] = slot.startTime.split(':').map(Number);
            const [endHour, endMinute] = slot.endTime.split(':').map(Number);
            heatmapData.push({
                x: day,
                y: startHour + startMinute / 60,
                r: 10,
                classroom: slot.classroom,
                subject: slot.subject,
            });
        });
    });

    const data = {
        datasets: [{
            label: 'Classroom Usage',
            data: heatmapData,
            backgroundColor: darkMode ? 'rgba(75, 192, 192, 0.6)' : 'rgba(75, 192, 192, 0.6)',
            borderColor: darkMode ? 'rgba(75, 192, 192, 1)' : 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
            hoverBackgroundColor: darkMode ? 'rgba(75, 192, 192, 0.8)' : 'rgba(75, 192, 192, 0.8)',
            hoverBorderColor: darkMode ? 'rgba(75, 192, 192, 1)' : 'rgba(75, 192, 192, 1)',
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                type: 'category',
                labels: timetable.days,
                title: {
                    display: true,
                    text: 'Day',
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
                    text: 'Hour',
                    color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                },
                grid: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                },
                ticks: {
                    stepSize: 1,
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
            tooltip: {
                backgroundColor: darkMode ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.8)',
                titleColor: darkMode ? '#fff' : '#000',
                bodyColor: darkMode ? '#fff' : '#000',
                borderColor: darkMode ? '#555' : '#ddd',
                borderWidth: 1,
            },
        },
        elements: {
            point: {
                radius: 10,
                hoverRadius: 15,
                pointStyle: 'circle',
            },
        },
    };

    return (
        <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg ${darkMode ? 'dark' : ''}`}>
            <h3 className={`text-xl font-semibold text-center ${darkMode ? 'text-gray-100' : 'text-gray-900'} mb-4`}>
                Classroom Usage Heatmap
            </h3>
            <div className="h-64 sm:h-80 md:h-96 lg:h-[32rem] xl:h-[40rem] w-full">
                <Scatter data={data} options={options} />
            </div>
        </div>
    );
};

export default memo(ClassroomUsage);
