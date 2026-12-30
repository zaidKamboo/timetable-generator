import { useSelector } from 'react-redux';
import { Line } from 'react-chartjs-2';
import { memo, useEffect } from 'react';
import gsap from 'gsap';
import { makeSelectAnalytics } from '../../../store/selectors';

const UsersDistribution = () => {
    const analytics = useSelector(makeSelectAnalytics);

    useEffect(() => {
        // GSAP intro animation for the line chart
        gsap.from(".chart-line", {
            opacity: 0,
            scale: 0.8,
            duration: 1,
            ease: "power2.out",
        });
    }, []);

    return (
        <div className="relative bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300 w-full overflow-hidden z-10"> {/* Added z-index and overflow */}
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white z-20 relative">Users Distribution</h2>
            <div className="chart-line z-20 relative" style={{ height: '400px', opacity: 1 }}> {/* Ensure chart remains on top */}
                <Line
                    data={{
                        labels: analytics.usersDistribution?.dates,
                        datasets: [{
                            label: 'Users',
                            data: analytics.usersDistribution?.counts,
                            backgroundColor: 'rgba(255, 99, 132, 0.2)',
                            borderColor: '#FF6384',
                            borderWidth: 2,
                            pointBackgroundColor: '#FF6384',
                            pointBorderColor: '#fff',
                            pointHoverRadius: 7,
                            pointHoverBorderWidth: 2,
                            tension: 0.4, // Smooth curve lines
                            fill: true,
                        }]
                    }}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false, // Allow the chart to fill the height of the container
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
                            },
                        },
                        scales: {
                            x: {
                                grid: {
                                    display: false,
                                },
                                ticks: {
                                    color: 'gray',
                                },
                            },
                            y: {
                                grid: {
                                    color: 'rgba(128, 128, 128, 0.1)',
                                },
                                ticks: {
                                    color: 'gray',
                                },
                            },
                        },
                        animation: {
                            duration: 1200,
                            easing: 'easeInOutQuad',
                        },
                        hover: {
                            mode: 'index',
                            intersect: false,
                            animationDuration: 400,
                        },
                    }}
                />
            </div>
        </div>
    );
};

export default memo(UsersDistribution);
