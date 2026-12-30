import { useEffect, memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Radar } from 'react-chartjs-2';
import { FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

import { showAlert } from '../../../store/slices/alert_slice';
import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import Footer from '../../../components/common/footer';
import Navbar from '../../../components/common/navbar';
import { dangerAlert, DocTitle } from '../../../utils';
import { fetchTestimonialsAnalytics } from '../../../store/slices/analytics_slice';
import { makeSelectAnalytics, makeSelectCollapsed, makeSelectDarkMode, makeSelectUser } from '../../../store/selectors';

const AnalyzeTestimonials = () => {
    const analytics = useSelector(makeSelectAnalytics);
    const darkMode = useSelector(makeSelectDarkMode);
    const user = useSelector(makeSelectUser);
    const collapsed = useSelector(makeSelectCollapsed);
    
    const dispatch = useDispatch();
    const navigate = useNavigate();
    useEffect(() => {
        try {
            if (!user?._id) navigate("/");
            if (user?.role !== 'admin') navigate('/dashboard');
            document.title = DocTitle + "Analyze Testimonials";
            dispatch(fetchTestimonialsAnalytics());
        } catch (error) {
            console.log(error)
            dispatch(showAlert(dangerAlert(error?.message)))
        }
    }, [dispatch, navigate, user]);

    const { averageTestimonialRating, testimonialsDistribution, testimonials } = analytics;

    const data = {
        labels: ['Rating 1', 'Rating 2', 'Rating 3', 'Rating 4', 'Rating 5'],
        datasets: [
            {
                label: 'Testimonials Ratings',
                data: testimonialsDistribution?.counts || [],
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
                pointBackgroundColor: 'rgba(54, 162, 235, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(54, 162, 235, 1)',
            },
        ],
    };

    const options = {
        scales: {
            r: {
                beginAtZero: true,
                grid: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                },
                pointLabels: {
                    color: darkMode ? '#fff' : '#000'
                },
                angleLines: {
                    color: darkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
                },
                ticks: {
                    color: darkMode ? '#fff' : '#000',
                    backdropColor: darkMode ? '#000' : '#fff'
                }
            }
        },
        plugins: {
            legend: { display: true, position: 'bottom', labels: { color: darkMode ? '#fff' : '#000' } },
        },
    };

    return (
        <div className="lg:flex dark:bg-gray-800 min-h-screen">
            <Sidebar />
            <div className={`flex-1 flex flex-col w-full ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <Navbar />
                <div className="bg-white dark:bg-gray-900 shadow rounded-lg p-6 flex-grow">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Testimonials Analysis</h2>

                    <div className="mb-8 overflow-x-auto">
                        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">All Testimonials</h3>
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-900">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Message</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Rating</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {testimonials?.map((testimonial, index) => (
                                    <tr key={index}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">{testimonial?.user?.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">{testimonial.message}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">
                                            <span className='flex text-yellow-300'>
                                                {[...Array(testimonial.rating)].map((_, i) => (
                                                    <FaStar key={i} />
                                                ))}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Ratings Distribution Chart (Radar) */}
                    <div className="mb-8">
                        <h3 className="text-lg w-full text-center font-semibold mb-2 text-gray-900 dark:text-white">Ratings Distribution</h3>
                        <div className="w-full lg:w-1/2 mx-auto">
                            <Radar data={data} options={options} />
                        </div>
                    </div>

                    {/* Average Rating */}
                    <div className="mb-8">
                        <h3 className="text-lg w-full text-center font-semibold mb-2 text-gray-900 dark:text-white">Average Rating</h3>
                        <div className="w-24 h-24 mx-auto">
                            <CircularProgressbar
                                value={averageTestimonialRating * 20} // Convert average rating to percentage
                                text={`${averageTestimonialRating?.toFixed(1)}`}
                                maxValue={100}
                                styles={{
                                    path: { stroke: darkMode ? '#fff' : '#000' },
                                    text: { fill: darkMode ? '#fff' : '#000' }
                                }}
                            />
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default memo(AnalyzeTestimonials);
