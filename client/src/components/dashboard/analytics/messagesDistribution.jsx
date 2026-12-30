import { useSelector } from 'react-redux';
import { Bar } from 'react-chartjs-2';
import { memo } from 'react';
import { makeSelectAnalytics } from '../../../store/selectors';

const MessagesDistribution = () => {
    const analytics = useSelector(makeSelectAnalytics);

    return (
        <div
            className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 relative w-full"
            style={{ overflow: 'hidden' }}
        >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Messages Distribution</h2>

            <div className="relative w-full h-auto" style={{ minHeight: '400px' }}>
                <Bar
                    data={{
                        labels: analytics.messagesDistribution?.dates,
                        datasets: [{
                            label: 'Messages',
                            data: analytics.messagesDistribution?.counts,
                            backgroundColor: '#36A2EB',
                            hoverBackgroundColor: '#329BDE',
                            borderColor: '#fff',
                            borderWidth: 2,
                        }]
                    }}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false, 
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
                            duration: 1500,
                            easing: 'easeInOutBounce',
                        },
                        hover: {
                            mode: 'nearest',
                            intersect: true,
                            animationDuration: 400,
                        },
                        scales: {
                            x: {
                                ticks: {
                                    color: '#ccc',
                                },
                                grid: {
                                    display: false,
                                },
                            },
                            y: {
                                ticks: {
                                    color: '#ccc',
                                },
                                grid: {
                                    color: '#444',
                                },
                            },
                        },
                    }}
                />
            </div>
        </div>
    );
};

export default memo(MessagesDistribution);
