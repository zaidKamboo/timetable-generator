import { useSelector } from 'react-redux';
import { Radar } from 'react-chartjs-2';
import { memo } from 'react';
import { makeSelectAnalytics } from '../../../store/selectors';

const ProfilesDistribution = () => {
    const analytics = useSelector(makeSelectAnalytics);

    return (
        <div
            className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 relative w-full"
            style={{ overflow: 'hidden' }}
        >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Profiles Distribution</h2>
            <div className="relative w-full h-auto" style={{ minHeight: '400px' }}> 
                <Radar
                    data={{
                        labels: analytics.profilesDistribution?.dates,
                        datasets: [{
                            label: 'Profiles',
                            data: analytics.profilesDistribution?.counts,
                            backgroundColor: 'rgba(255, 99, 132, 0.2)',
                            borderColor: 'rgba(255, 99, 132, 1)',
                            borderWidth: 2,
                            pointBackgroundColor: 'rgba(255, 99, 132, 1)',
                            pointBorderColor: '#fff',
                            pointHoverBackgroundColor: '#fff',
                            pointHoverBorderColor: 'rgba(255, 99, 132, 1)',
                        }]
                    }}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false, 
                        scales: {
                            r: {
                                angleLines: {
                                    display: true,
                                    color: 'rgba(0, 0, 0, 0.1)',
                                },
                                grid: {
                                    color: 'rgba(0, 0, 0, 0.1)',
                                },
                                ticks: {
                                    suggestedMin: 0,
                                    suggestedMax: 10,
                                    color: 'gray',
                                }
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

export default memo(ProfilesDistribution);
