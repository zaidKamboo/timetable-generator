import { memo, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MdNotifications, MdEvent, MdSchedule, MdDone, MdDelete } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

import {
    fetchGeneralNotifications,
    setClassNotifications,
    markAsReadThunk,
    deleteNotificationThunk
} from '../../../store/slices/notifications_slice';
import {
    selectUnreadClassNotifications,
    selectViewedClassNotifications,
    selectUnreadCollaborationNotifications,
    selectViewedCollaborationNotifications,
    makeSelectLoading,
    makeSelectError
} from '../../../store/selectors/notification_selectors';
import { makeSelectTimetables, makeSelectUser } from '../../../store/selectors';

const Notifications = () => {
    const user = useSelector(makeSelectUser);
    const timetables = useSelector(makeSelectTimetables);
    const loading = useSelector(makeSelectLoading);
    const error = useSelector(makeSelectError);
    const unreadClassNotifications = useSelector(selectUnreadClassNotifications);
    const viewedClassNotifications = useSelector(selectViewedClassNotifications);
    const unreadCollaborationNotifications = useSelector(selectUnreadCollaborationNotifications);
    const viewedCollaborationNotifications = useSelector(selectViewedCollaborationNotifications);


    const dispatch = useDispatch();
    const navigate = useNavigate();


    useEffect(() => {
        if (!user?._id) navigate('/');
        else dispatch(fetchGeneralNotifications(user?._id));
    }, [user, navigate, dispatch]);

    useEffect(() => {
        if (timetables && timetables.length > 0) {
            const notifications = [];
            const processedDates = new Set();
            const now = new Date();

            timetables.forEach(timetable => {
                Object.keys(timetable.timeSlots).forEach(day => {
                    timetable.timeSlots[day].forEach(slot => {
                        const [startHour, startMinute] = slot.startTime.split(':').map(Number);
                        const classDate = new Date(now);
                        classDate.setHours(startHour, startMinute, 0, 0);

                        if (classDate > now && classDate < new Date(now.getTime() + 24 * 60 * 60 * 1000)) {
                            const options = { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'Asia/Kolkata' };
                            const dateString = classDate.toLocaleDateString(undefined, options);

                            if (!processedDates.has(dateString)) {
                                notifications.push({
                                    type: 'class',
                                    message: `Upcoming class ${slot.subject} in ${slot.classroom} classroom at ${slot.startTime}`,
                                    date: dateString,
                                    time: slot.startTime,
                                    id: timetable._id, // Use unique identifier
                                    read: timetable.viewed, // Make sure timetable has 'viewed' field
                                });
                                processedDates.add(dateString);
                            }
                        }
                    });
                });
            });
            const unreadClass = notifications.filter(notification => !notification.read);
            const viewedClass = notifications.filter(notification => notification.read);
            dispatch(setClassNotifications({ unreadClass, viewedClass }));
        }
    }, [timetables, dispatch]);


    const handleMarkAsRead = notificationId => dispatch(markAsReadThunk(notificationId));

    const handleDeleteNotification = notificationId => dispatch(deleteNotificationThunk(notificationId));

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-6">
            <div className="flex text-cyan-950 dark:text-gray-200 items-center mb-4">
                <MdNotifications className="text-3xl  mr-3" />
                <h2 className="text-2xl font-bold">Notifications</h2>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">Error: {error}</p>}

            {unreadClassNotifications.length > 0 && (
                <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3">Unread Class-related Notifications</h3>
                    <ul>
                        {unreadClassNotifications.map((notification, index) => (
                            <li key={index} className="mb-3 p-4 bg-blue-100 dark:bg-blue-700 rounded-lg flex items-start">
                                <MdEvent className="text-xl text-gray-600 dark:text-gray-300 mr-3" />
                                <div>
                                    <span className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                                        <MdSchedule className="mr-1" />
                                        {notification.date}
                                    </span>
                                    <span className="text-sm text-gray-800 dark:text-gray-100 block mt-1">{notification.message}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Unread Collaboration-related notifications */}
            {unreadCollaborationNotifications.length > 0 && (
                <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3">Unread Collaboration-related Notifications</h3>
                    <ul>
                        {unreadCollaborationNotifications.map((notification, index) => (
                            <li key={index} className="mb-3 p-4 bg-blue-100 dark:bg-blue-700 rounded-lg flex items-start">
                                <MdEvent className="text-xl text-gray-600 dark:text-gray-300 mr-3" />
                                <div>
                                    <span className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                                        <MdSchedule className="mr-1" />
                                        {notification.timestamp ? new Date(notification.timestamp).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : ''}
                                    </span>
                                    <span className="text-sm text-gray-800 dark:text-gray-100 block mt-1">{notification.message}</span>
                                    <div className="flex mt-2">
                                        <button
                                            onClick={() => handleMarkAsRead(notification._id)}
                                            className="bg-green-500 text-white px-2 py-1 rounded-md flex items-center mr-2"
                                        >
                                            <MdDone className="mr-1" /> Mark as Read
                                        </button>
                                        <button
                                            onClick={() => handleDeleteNotification(notification._id)}
                                            className="bg-red-500 text-white px-2 py-1 rounded-md flex items-center"
                                        >
                                            <MdDelete className="mr-1" /> Delete
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Viewed Class-related notifications */}
            {viewedClassNotifications.length > 0 && (
                <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3">Viewed Class-related Notifications</h3>
                    <ul>
                        {viewedClassNotifications.map((notification, index) => (
                            <li key={index} className="mb-3 p-4 bg-green-100 dark:bg-green-700 rounded-lg flex items-start">
                                <MdEvent className="text-xl text-gray-600 dark:text-gray-300 mr-3" />
                                <div>
                                    <span className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                                        <MdSchedule className="mr-1" />
                                        {notification.date}
                                    </span>
                                    <span className="text-sm text-gray-800 dark:text-gray-100 block mt-1">{notification.message}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Viewed Collaboration-related notifications */}
            {viewedCollaborationNotifications.length > 0 && (
                <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3">Viewed Collaboration-related Notifications</h3>
                    <ul>
                        {viewedCollaborationNotifications.map((notification, index) => (
                            <li key={index} className="mb-3 p-4 bg-green-100 dark:bg-green-700 rounded-lg flex items-start">
                                <MdEvent className="text-xl text-gray-600 dark:text-gray-300 mr-3" />
                                <div>
                                    <span className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                                        <MdSchedule className="mr-1" />
                                        {notification.timestamp ? new Date(notification.timestamp).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : ''}
                                    </span>
                                    <span className="text-sm text-gray-800 dark:text-gray-100 block mt-1">{notification.message}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default memo(Notifications);
