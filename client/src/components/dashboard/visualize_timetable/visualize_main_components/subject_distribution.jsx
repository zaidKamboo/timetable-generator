import { Pie } from 'react-chartjs-2';
import { useSelector } from 'react-redux';
import { memo } from 'react';

import { makeSelectDarkMode, makeSelectTimetable } from '../../../../store/selectors';

const SubjectDistribution = () => {
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);

    if (!timetable || !timetable.days || !timetable.timeSlots) {
        return (
            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold text-center text-gray-900 dark:text-gray-100 mb-4">
                    Subject Distribution
                </h3>
                <p className="text-center text-gray-700 dark:text-gray-300">
                    No timetable data found.
                </p>
            </div>
        );
    }

    const subjects = timetable.days.reduce((allSubjects, day) => {
        const daySubjects = timetable.timeSlots[day]?.map(slot => slot.subject) ?? [];
        return [...allSubjects, ...daySubjects];
    }, []);

    const subjectCountMap = subjects.reduce((acc, subject) => {
        acc[subject] = (acc[subject] || 0) + 1;
        return acc;
    }, {});

    const labels = Object.keys(subjectCountMap);
    const data = Object.values(subjectCountMap);

    const chartData = {
        labels: labels,
        datasets: [{
            data: data,
            backgroundColor: [
                '#FF6384', '#36A2EB', '#FFCE56', '#66BB6A',
                '#FF7043', '#BA68C8', '#4DB6AC', '#9575CD',
            ],
            hoverBackgroundColor: [
                '#FF6384', '#36A2EB', '#FFCE56', '#66BB6A',
                '#FF7043', '#BA68C8', '#4DB6AC', '#9575CD',
            ],
            borderWidth: 2,
            borderColor: darkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
            hoverOffset: 10, // Offset for hover effect to make segments expand
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                },
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        const total = context.dataset.data.reduce((acc, curr) => acc + curr, 0);
                        const percentage = ((context.raw / total) * 100).toFixed(2);
                        return `${context.label}: ${context.raw} (${percentage}%)`;
                    }
                },
                backgroundColor: darkMode ? '#333' : '#fff',
                titleColor: darkMode ? '#fff' : '#000',
                bodyColor: darkMode ? '#fff' : '#000',
            },
        },
        animation: {
            duration: 1500, // Smooth animation duration
            easing: 'easeInOutQuad',
        },
        hover: {
            mode: 'nearest',
            intersect: true,
        },
    };

    return (
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-center text-gray-900 dark:text-gray-100 mb-4">
                Subject Distribution
            </h3>
            <div className="mt-4 h-64 sm:h-80 md:h-96 lg:h-[32rem] xl:h-[40rem]">
                <Pie data={chartData} options={chartOptions} />
            </div>
        </div>
    );
};

export default memo(SubjectDistribution);
