import { useSelector } from 'react-redux';
import { Line } from 'react-chartjs-2';
import { memo } from 'react';
import { Chart as ChartJS, LineElement, PointElement, Tooltip, Legend, Title, Filler } from 'chart.js';
import { makeSelectDarkMode, makeSelectTimetable } from '../../../../store/selectors';

ChartJS.register(LineElement, PointElement, Tooltip, Legend, Title, Filler);

const LectureDurationData = () => {
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);

    const lectureDurations = timetable?.timeSlots ? Object.values(timetable?.timeSlots).flat().map(slot => {
        const [startHour, startMinute] = slot?.startTime.split(':').map(Number);
        const [endHour, endMinute] = slot?.endTime.split(':').map(Number);
        return (endHour * 60 + endMinute) - (startHour * 60 + startMinute);
    }) : [];
    const durationCounts = lectureDurations.reduce((acc, duration) => {
        acc[duration] = (acc[duration] || 0) + 1;
        return acc;
    }, {});
    const lectureDurationData = {
        labels: Object.keys(durationCounts),
        datasets: [
            {
                label: 'Lecture Duration Distribution',
                data: Object.values(durationCounts),
                backgroundColor: darkMode ? 'rgba(54, 162, 235, 0.2)' : 'rgba(54, 162, 235, 0.2)',
                borderColor: darkMode ? '#36A2EB' : '#36A2EB',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
            },
        ],
    };

    return (
        <>
            <h3 className="text-lg text-cyan-950 dark:text-white font-bold mb-2">Lecture Duration Data</h3>
            <div className="mb-4">
                <Line
                    data={lectureDurationData}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: true,
                                position: 'top',
                                labels: {
                                    color: darkMode ? '#fff' : '#000',
                                    font: { size: 14 },
                                },
                            },
                            tooltip: {
                                backgroundColor: darkMode ? '#333' : '#fff',
                                titleColor: darkMode ? '#fff' : '#000',
                                bodyColor: darkMode ? '#fff' : '#000',
                                borderWidth: 1,
                                borderColor: darkMode ? '#444' : '#ddd',
                                padding: 10,
                                bodyFont: { size: 16 },
                                titleFont: { size: 18, weight: 'bold' },
                                animation: {
                                    duration: 500,
                                    easing: 'easeInOutCubic',
                                },
                            },
                        },
                        scales: {
                            x: {
                                grid: { color: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' },
                                ticks: {
                                    color: darkMode ? '#fff' : '#000',
                                },
                            },
                            y: {
                                grid: { color: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' },
                                ticks: {
                                    beginAtZero: true,
                                    color: darkMode ? '#fff' : '#000',
                                },
                            },
                        },
                        animation: {
                            duration: 1000,
                            easing: 'easeInOutExpo',
                        },
                        hover: {
                            mode: 'nearest',
                            intersect: true,
                            animationDuration: 400,
                        },
                    }}
                />
            </div>
        </>
    );
}

export default memo(LectureDurationData);
