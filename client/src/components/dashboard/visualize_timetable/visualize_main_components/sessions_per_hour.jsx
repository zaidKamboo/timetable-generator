import React from 'react';
import { Chart, registerables } from 'chart.js';
import { Line } from 'react-chartjs-2';
import 'chartjs-adapter-date-fns';
import { useSelector } from 'react-redux';

import { makeSelectDarkMode, makeSelectTimetable } from '../../../../store/selectors';

Chart.register(...registerables);

const SessionsPerHour = () => {
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);

    // Check if timetable data is available
    if (!timetable || !timetable.days || !timetable.timeSlots) {
        return (
            <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg ${darkMode ? 'dark' : ''}`}>
                <h3 className={`text-xl font-semibold text-center ${darkMode ? 'text-gray-100' : 'text-gray-900'} mb-4`}>
                    Sessions Per Hour
                </h3>
                <p className={`text-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    No timetable data found.
                </p>
            </div>
        );
    }

    // Prepare data for sessions per hour
    const sessionsPerHourData = {};
    timetable.days.forEach(day => {
        timetable.timeSlots[day]?.forEach(slot => {
            const [startHour] = slot.startTime.split(':').map(Number);
            if (!sessionsPerHourData[startHour]) {
                sessionsPerHourData[startHour] = 0;
            }
            sessionsPerHourData[startHour]++;
        });
    });

    // Sort hours to ensure the line chart displays data in order
    const hours = Object.keys(sessionsPerHourData).sort((a, b) => Number(a) - Number(b));
    const sessionCounts = hours.map(hour => sessionsPerHourData[hour]);

    // Chart data object
    const data = {
        labels: hours,
        datasets: [
            {
                label: 'Sessions Per Hour',
                data: sessionCounts,
                fill: false,
                borderColor: darkMode ? 'rgba(75, 192, 192, 1)' : 'rgba(75, 192, 192, 1)',
                backgroundColor: darkMode ? 'rgba(75, 192, 192, 0.6)' : 'rgba(75, 192, 192, 0.6)',
                tension: 0.1,
                pointBackgroundColor: darkMode ? 'rgba(75, 192, 192, 1)' : 'rgba(75, 192, 192, 1)',
                pointHoverRadius: 8, // Increase point size on hover
                pointHoverBackgroundColor: darkMode ? 'rgba(255, 99, 132, 1)' : 'rgba(255, 99, 132, 1)', // Change color on hover
                pointHoverBorderWidth: 2,
                pointHoverBorderColor: darkMode ? 'rgba(255, 255, 255, 1)' : 'rgba(0, 0, 0, 1)',
            },
        ],
    };

    // Chart options
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Hour of the Day',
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
                    text: 'Number of Sessions',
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
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return `Hour ${context.label}: ${context.raw} sessions`;
                    },
                },
                backgroundColor: darkMode ? '#333' : '#fff',
                titleColor: darkMode ? '#fff' : '#000',
                bodyColor: darkMode ? '#fff' : '#000',
            },
        },
        animation: {
            duration: 1500,
            easing: 'easeInOutQuad', // Smooth animation
        },
        hover: {
            mode: 'nearest',
            intersect: true,
            animationDuration: 400, // Duration for hover animations
        },
    };

    return (
        <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg ${darkMode ? 'dark' : ''}`}>
            <h3 className={`text-xl font-semibold text-center ${darkMode ? 'text-gray-100' : 'text-gray-900'} mb-4`}>
                Sessions Per Hour
            </h3>
            <div className="h-80">
                <Line data={data} options={options} />
            </div>
        </div>
    );
};

export default SessionsPerHour;
