import { useSelector } from 'react-redux';
import { PolarArea } from 'react-chartjs-2';
import { memo } from 'react';
import { makeSelectAnalytics } from '../../../store/selectors';

const SettingsDistribution = () => {
    const analytics = useSelector(makeSelectAnalytics);

    return (
        <div
            className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 relative w-full"
            style={{ overflow: 'hidden' }}
        >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Settings Distribution</h2>
            <div className="relative w-full h-auto" style={{ minHeight: '400px' }}>
                <PolarArea
                    data={{
                        labels: analytics.settingsDistribution?.dates,
                        datasets: [{
                            label: 'Settings',
                            data: analytics.settingsDistribution?.counts || 0,
                            backgroundColor: [
                                'rgba(255, 99, 132, 0.8)',
                                'rgba(54, 162, 235, 0.8)',
                                'rgba(255, 206, 86, 0.8)',
                                'rgba(75, 192, 192, 0.8)',
                                'rgba(153, 102, 255, 0.8)',
                            ],
                            borderColor: 'rgba(255, 255, 255, 0.7)',
                            borderWidth: 2,
                        }]
                    }}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        elements: {
                            arc: {
                                borderWidth: 2,
                            }
                        },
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
                            animateRotate: true,
                            animateScale: true,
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
};

export default memo(SettingsDistribution);
