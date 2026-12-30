import { useSelector } from 'react-redux';
import { Doughnut } from 'react-chartjs-2';
import { makeSelectDarkMode, makeSelectTimetable } from '../../../../store/selectors';
import { memo } from 'react';

const ClassroomUsageData = () => {
    const timetable = useSelector(makeSelectTimetable);
    const darkMode = useSelector(makeSelectDarkMode);
    const classrooms = timetable?.timeSlots ? Object.values(timetable?.timeSlots).flat().map(slot => slot?.classroom) : [];
    const classroomCounts = classrooms.reduce((acc, classroom) => {
        acc[classroom] = (acc[classroom] || 0) + 1;
        return acc;
    }, {});
    const classroomUsageData = {
        labels: Object.keys(classroomCounts),
        datasets: [
            {
                label: 'Classroom Usage',
                data: Object.values(classroomCounts),
                backgroundColor: darkMode
                    ? ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
                    : ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'],
                borderColor: darkMode ? 'rgba(0, 0, 0, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                borderWidth: 1,
                hoverBackgroundColor: darkMode
                    ? ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
                    : ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'],
                hoverBorderColor: darkMode ? 'rgba(0, 0, 0, 0.2)' : 'rgba(0, 0, 0, 0.2)',
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)',
                },
            },
            tooltip: {
                backgroundColor: darkMode ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.8)',
                titleColor: darkMode ? '#fff' : '#000',
                bodyColor: darkMode ? '#fff' : '#000',
                borderColor: darkMode ? '#555' : '#ddd',
                borderWidth: 1,
                padding: 10,
                bodyFont: { size: 16 },
                titleFont: { size: 18, weight: 'bold' },
                animation: {
                    duration: 500,
                    easing: 'easeInOutCubic',
                },
            },
        },
        elements: {
            arc: {
                borderWidth: 2,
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
    };

    return (
        <div className={`bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg ${darkMode ? 'dark' : ''}`}>
            <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-gray-100' : 'text-cyan-950'}`}>
                Classroom Usage Data
            </h3>
            <div className="mb-4">
                <Doughnut
                    data={classroomUsageData}
                    options={options}
                />
            </div>
        </div>
    );
};

export default memo(ClassroomUsageData);
