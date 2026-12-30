import { useSelector } from 'react-redux';
import { Doughnut } from 'react-chartjs-2';
import { memo } from 'react';
import { makeSelectAnalytics } from '../../../store/selectors';

const TestimonialsDistribution = () => {
    const analytics = useSelector(makeSelectAnalytics);

    return (
        <div
            className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 relative w-full"
            style={{ overflow: 'hidden' }}
        >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Testimonials Distribution</h2>
            <div className="relative w-full h-auto" style={{ minHeight: '400px' }}> 
                <Doughnut
                    data={{
                        labels: analytics.testimonialsDistribution?.dates,
                        datasets: [{
                            label: 'Testimonials',
                            data: analytics.testimonialsDistribution?.counts,
                            backgroundColor: [
                                '#FF6384',
                                '#36A2EB',
                                '#FFCE56',
                                '#4BC0C0',
                                '#9966FF',
                            ],
                            hoverBackgroundColor: [
                                '#FF4D72',
                                '#329BDE',
                                '#FFD836',
                                '#36D7B7',
                                '#6A5ACD',
                            ],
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
                        scales: {
                        },
                    }}
                />
            </div>
        </div>
    );
};

export default memo(TestimonialsDistribution);
