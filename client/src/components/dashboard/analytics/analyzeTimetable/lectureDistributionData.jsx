import { useSelector } from 'react-redux';
import { Pie } from 'react-chartjs-2';
import { memo } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';
import { makeSelectDarkMode, makeSelectTimetable } from '../../../../store/selectors';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

const LectureDistributionData = () => {
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);
    const subjects = timetable?.timeSlots ? Object.values(timetable?.timeSlots).flat().map(slot => slot?.subject) : [];
    const subjectCounts = subjects.reduce((acc, subject) => {
        acc[subject] = (acc[subject] || 0) + 1;
        return acc;
    }, {});
    const lectureDistributionData = {
        labels: Object.keys(subjectCounts),
        datasets: [
            {
                label: 'Lecture Distribution',
                data: Object.values(subjectCounts),
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'],
                hoverBackgroundColor: ['#FF6F91', '#36A2D5', '#FFCE6D', '#4BC0B0', '#9966DF', '#FF9F50'],
                borderWidth: 1,
                borderColor: darkMode ? '#333' : '#ddd',
            },
        ],
    };

    return (
        <>
            <h3 className="text-lg text-cyan-950 dark:text-white font-bold mb-2">Lecture Distribution Data</h3>
            <div className="mb-4">
                <Pie
                    data={lectureDistributionData}
                    options={{
                        responsive: true,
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
                                callbacks: {
                                    label: function (tooltipItem) {
                                        return `${tooltipItem.label}: ${tooltipItem.raw}`;
                                    },
                                },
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
                        animations: {
                            tension: {
                                duration: 1000,
                                easing: 'easeInOutQuad',
                                from: 1,
                                to: 0,
                                loop: true,
                            },
                        },
                        layout: {
                            padding: 20,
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
    )
}

export default memo(LectureDistributionData);
