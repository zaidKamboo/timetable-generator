import { useSelector } from 'react-redux';
import { Pie } from 'react-chartjs-2';
import { memo } from 'react';
import { makeSelectAnalytics } from '../../../store/selectors';

const TimetableDistribution = () => {
    const analytics = useSelector(makeSelectAnalytics);

    return (
        <div
            className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 relative w-full"
            style={{ overflow: 'hidden' }} // Ensures overflow content is hidden
        >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Timetable Distribution</h2>

            <div className="relative z-10 w-full h-auto" style={{ minHeight: '400px' }}>
                <Pie
                    data={{
                        labels: analytics.timetableDistribution?.departments,
                        datasets: [{
                            data: analytics.timetableDistribution?.counts,
                            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
                            hoverBackgroundColor: ['#FF4D72', '#329BDE', '#FFD836'],
                            borderColor: '#fff',
                            borderWidth: 2,
                        }]
                    }}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,  // Make the chart fully responsive
                        plugins: {
                            legend: {
                                display: true,
                                position: 'bottom',
                                labels: {
                                    color: 'gray',
                                    font: {
                                        size: 14,
                                    },
                                },
                            },
                            tooltip: {
                                backgroundColor: '#333',
                                titleColor: '#fff',
                                bodyColor: '#fff',
                                borderWidth: 1,
                                borderColor: '#fff',
                                padding: 10,
                                bodyFont: {
                                    size: 16,
                                },
                                titleFont: {
                                    size: 18,
                                    weight: 'bold',
                                },
                                animation: {
                                    duration: 500,
                                    easing: 'easeInOutCubic',
                                },
                            },
                        },
                        animation: {
                            animateScale: true,
                            animateRotate: true,
                            duration: 1000,
                            easing: 'easeInOutExpo',
                        },
                        hover: {
                            mode: 'nearest',
                            intersect: true,
                            animationDuration: 400,
                        },
                        layout: {
                            padding: {
                                top: 0,  // Set padding to zero to prevent any extra layers
                                bottom: 0,
                                left: 0,
                                right: 0
                            }
                        },
                    }}
                />
            </div>
        </div>
    );
};

export default memo(TimetableDistribution);
