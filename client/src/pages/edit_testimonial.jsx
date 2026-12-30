import { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { showAlert } from '../store/slices/alert_slice';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaUser, FaComment, FaStar } from 'react-icons/fa';

import { dangerAlert, DocTitle, warningAlert } from '../utils';
import Navbar from '../components/common/navbar';
import Footer from '../components/common/footer';
import { updateTestimonial } from '../store/slices/testimonial_slice';
import { makeSelectTestimonial, makeSelectUser } from '../store/selectors';

const EditTestimonial = () => {
    const user = useSelector(makeSelectUser);
    const testimonial = useSelector(makeSelectTestimonial);
    const [name, setName] = useState(user?.name ? user?.name : '');
    const [message, setMessage] = useState(testimonial?.message ? testimonial?.message : '');
    const [rating, setRating] = useState(testimonial?.rating ? testimonial?.rating : '');
    const [errors, setErrors] = useState({});
    const location = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const validateForm = () => {
        const newErrors = {};
        if (!name) newErrors.name = 'Name is required.';
        if (!message) newErrors.message = 'Message is required.';
        if (!rating) newErrors.rating = 'Rating is required.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (validateForm()) {
            const testimonialData = { message, rating };
            testimonialData.user = user?._id;
            dispatch(updateTestimonial(testimonial?._id, testimonialData, navigate));
        } else {
            dispatch(showAlert(dangerAlert('Please check all fields are correctly filled.')));
        }
    };

    useEffect(() => {
        if (!user?.name) {
            dispatch(showAlert(warningAlert("Please login to add testimonial.")));
            navigate("/login", { state: { from: location } });
        }
        if (!testimonial?.rating) {
            navigate("/")
        }
        document.title = DocTitle + "Edit Testimonial";
    }, [user, navigate]);

    return (
        <>
            <Navbar />
            <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
                <form onSubmit={handleSubmit} className="max-w-lg w-full bg-white dark:bg-gray-800 shadow-md rounded-lg p-8 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200 flex items-center">
                        <FaComment className="mr-2" /> Edit Testimonial
                    </h2>
                    <div>
                        <label htmlFor="name" className="block text-gray-700 dark:text-gray-200 text-sm font-bold mb-2">
                            <FaUser className="inline mr-1" /> Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-900"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-gray-700 dark:text-gray-200 text-sm font-bold mb-2">
                            <FaComment className="inline mr-1" /> Message
                        </label>
                        <textarea
                            id="message"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-900"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            rows="4"
                        />
                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </div>
                    <div>
                        <label htmlFor="rating" className="block text-gray-700 dark:text-gray-200 text-sm font-bold mb-2">
                            <FaStar className="inline mr-1" /> Rating
                        </label>
                        <input
                            type="number"
                            id="rating"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 dark:text-gray-300 leading-tight focus:outline-none focus:shadow-outline bg-gray-50 dark:bg-gray-900"
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                            min="1"
                            max="5"
                        />
                        {errors.rating && <p className="text-red-500 text-xs mt-1">{errors.rating}</p>}
                    </div>
                    <div className="flex items-center justify-between">
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition duration-300 ease-in-out"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
            <Footer />
        </>
    );
};

export default memo(EditTestimonial);
