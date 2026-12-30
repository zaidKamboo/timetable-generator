import { useSelector } from 'react-redux';
import { Bar } from 'react-chartjs-2';
import { memo } from 'react';
import { makeSelectDarkMode, makeSelectTimetable } from '../../../../store/selectors';

const TimeSlotsAnalysis = () => {
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);

    const backgroundColor = darkMode ? '#2C3E50' : '#FFFFFF';
    const gridColor = darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    const borderColor = darkMode ? '#BDC3C7' : '#36A2EB';
    const hoverBackgroundColor = darkMode ? '#1F78C1' : '#1F78C1';

    const lecturesPerDayData = {
        labels: Object.keys(timetable?.timeSlots || {}),
        datasets: [
            {
                label: 'Number of Lectures',
                data: Object.values(timetable?.timeSlots || {}).map(slots => slots.length),
                backgroundColor: '#36A2EB',
                borderColor: borderColor,
                borderWidth: 1,
                hoverBackgroundColor: hoverBackgroundColor,
                hoverBorderColor: borderColor,
            },
        ],
    };

    return (
        <>
            <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-cyan-950'}`}>Time Slots Analysis</h3>
            <div className="relative w-full h-auto" style={{ minHeight: '400px' }}>
                <Bar
                    data={lecturesPerDayData}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: true,
                                position: 'top',
                                labels: {
                                    color: darkMode ? 'white' : 'gray',
                                    font: { size: 14 },
                                },
                            },
                            tooltip: {
                                backgroundColor: darkMode ? '#333' : '#333',
                                titleColor: '#fff',
                                bodyColor: '#fff',
                                borderWidth: 1,
                                borderColor: '#fff',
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
                                stacked: true,
                                grid: { color: gridColor }
                            },
                            y: {
                                stacked: true,
                                grid: { color: gridColor },
                                ticks: {
                                    beginAtZero: true,
                                }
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

export default memo(TimeSlotsAnalysis);
