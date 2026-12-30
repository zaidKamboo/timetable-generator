import { memo, useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { useSelector } from 'react-redux';
import { format, parse } from 'date-fns';

import { makeSelectAnalytics } from '../../../store/selectors';

const TimetableCreationTrend = () => {
    const analytics = useSelector(makeSelectAnalytics);
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: []
    });

    useEffect(() => {
        if (analytics?.timetableCreationTrend) {
            const labels = Object.keys(analytics.timetableCreationTrend).map(dateStr => {
                const date = parse(dateStr, 'yyyy-M', new Date());
                return format(date, 'MMMM yyyy');
            });
            const data = Object.values(analytics.timetableCreationTrend);

            setChartData({
                labels,
                datasets: [{
                    label: 'Timetables Created',
                    data,
                    fill: false,
                    backgroundColor: 'rgba(75,192,192,0.2)',
                    borderColor: 'rgba(75,192,192,1)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(75,192,192,1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(75,192,192,1)',
                }]
            });
        }
    }, [analytics]);

    return (
        <div
            className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mt-6 hover:shadow-xl transition-shadow duration-300 relative w-full"
            style={{ overflow: 'hidden' }}
        >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Timetable Creation Trend</h2>
            <div className="relative w-full h-auto" style={{ minHeight: '400px' }}>
                <Line
                    data={chartData}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                display: true,
                                title: { display: true, text: 'Months' },
                                grid: { color: 'rgba(0,0,0,0.1)' },
                            },
                            y: {
                                display: true,
                                title: { display: true, text: 'Count' },
                                grid: { color: 'rgba(0,0,0,0.1)' },
                                ticks: {
                                    beginAtZero: true,
                                }
                            },
                        },
                        plugins: {
                            legend: {
                                display: true,
                                position: 'bottom',
                                labels: {
                                    color: 'gray',
                                    font: { size: 14 },
                                },
                            },
                            tooltip: {
                                backgroundColor: '#333',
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
        </div>
    );
}

export default memo(TimetableCreationTrend);
