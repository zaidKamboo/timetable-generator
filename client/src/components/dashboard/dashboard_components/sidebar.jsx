import { memo, useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    AiOutlineSchedule,
    AiOutlineTable,
    AiOutlineLineChart,
    AiOutlineSetting,
    AiOutlineUser,
    AiOutlineEye,
    AiOutlineApartment
} from 'react-icons/ai';
import { MdOutlineSchool, MdOutlineClass } from 'react-icons/md';
import { FaAngleDoubleLeft } from 'react-icons/fa';
import { FaAngleDoubleRight } from 'react-icons/fa';

import { FaChevronUp, FaChevronDown, FaBars } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { makeSelectCollapsed, makeSelectUser } from '../../../store/selectors';
import { collapse, uncollapse } from '../../../store/slices/collapsed_slice';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false); 
    const collapsed = useSelector(makeSelectCollapsed); 
    const user = useSelector(makeSelectUser);
    const dispatch = useDispatch();
    const toggleSidebar = () => setIsOpen(!isOpen); 

    const navItems = [
        { path: '/dashboard/createTimetable', icon: <AiOutlineSchedule size={20} />, label: 'Create Timetable' },
        { path: '/dashboard/viewTimetables', icon: <AiOutlineTable size={20} />, label: 'View Timetables' },
        { path: '/dashboard/viewYourTimetables', icon: <AiOutlineUser size={20} />, label: 'View Your Timetables' },
        { path: '/dashboard/visualizeTimetable', icon: <AiOutlineEye size={20} />, label: 'Visualize A Timetable' },
        { path: '/dashboard/settings', icon: <AiOutlineSetting size={20} />, label: 'Settings' },
    ];

    if (user?.role === 'admin') {
        navItems.push(
            { path: '/dashboard/manageDepartments', icon: <AiOutlineApartment size={20} />, label: 'Manage Departments' },
            { path: '/dashboard/manageCourses', icon: <MdOutlineSchool size={20} />, label: 'Manage Courses' },
            { path: '/dashboard/manageClasses', icon: <MdOutlineClass size={20} />, label: 'Manage Classes' },
            { path: '/dashboard/analytics', icon: <AiOutlineLineChart size={20} />, label: 'Application Analytics' },
        );
    }

    return (
        <div className={`fixed ${isOpen ? 'w-fit' : 'w-10'}  right-0 bg-transparent z-10 lg:w-fit lg:fixed lg:top-0 lg:left-0 lg:dark:bg-gray-950 lg:bg-cyan-950  min-h-full lg:border-r lg:border-r-white dark:border-gray-900 flex lg:flex-col items-center`}>
            <div className='hidden lg:block' >

            <button
                className="block lg:hidden p-4 w-full bg-cyan-950 dark:bg-blue-400 text-white"
                onClick={toggleSidebar}
            >
                {isOpen ? (
                    <div className='flex justify-between items-center'>
                        Close Menu
                        <FaChevronUp size={24} />
                    </div>
                ) : (
                    <div className='flex justify-between items-center'>
                        Open Menu
                        <FaChevronDown className='font-light' size={24} />
                    </div>
                )}
            </button>

            <aside className={`lg:w-full lg:h-screen absolute w-full dark:bg-gray-950 lg:static text-white shadow-md backdrop-blur-xl transition-all duration-500 lg:block ${isOpen ? 'block' : 'hidden'}`}>


                <div className={`hidden lg:flex lg:justify-end lg:items-center lg:py-4 lg:px-4`}>
                    <button
                        onClick={() => collapsed ? dispatch(uncollapse()) : dispatch(collapse())}
                        className="text-white focus:outline-none"
                    >
                        {collapsed ? <FaAngleDoubleRight size={24} /> : <FaAngleDoubleLeft size={24} />}
                    </button>

                </div>
                    <hr className="hidden lg:flex h-[.1rem] mx-3 bg-gradient-to-r from-gray-500 via-white/80 to-gray-500 dark:bg-gradient-to-r dark:from-white/80 dark:via-gray-700 dark:to-white  border-0 rounded-full" />

                <nav className={`lg:mt-4 ${collapsed ? 'lg:w-[4vw]' : 'lg:w-[19vw]'}`}>
                    {navItems.map(({ path, icon, label }, index) => (
                        <NavLink
                            key={index}
                            to={path}
                            className={({ isActive }) =>
                                isActive
                                    ? `flex items-center py-2.5 px-4 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 text-cyan-950 dark:bg-gradient-to-r dark:from-gray-800 dark:via-gray-700 dark:to-gray-600 dark:text-white font-semibold rounded-full mx-1 transition-all duration-500 ${collapsed ? 'justify-center' : ''} ${index === navItems.length - 1 ? 'mb-4 lg:mb-0' : ''} `
                                    : `flex items-center py-2.5 px-4 dark:bg-gray-950  lg:text-gray-200 hover:bg-gray-200 text-cyan-900 hover:text-cyan-950 dark:text-gray-200 dark:hover:text-white dark:hover:bg-gray-700 rounded-full mx-1 transition-all duration-500 ${collapsed ? 'justify-center' : ''} ${index === navItems.length - 1 ? 'mb-4 lg:mb-0' : ''} `
                            }
                        >
                            <div className="bg-red-0 flex lg:hidden w-full items-center ">
                                <span className='mr-5'>
                                    {icon}
                                </span>
                                {label}
                            </div>
                            <div className='hidden lg:flex items-center justify-center'
                            >
                                <span className={`${collapsed ? 'mx-auto' : 'mr-5 lg:mr-4'}`}>
                                    {icon}
                                </span>
                                {!collapsed && label}
                            </div>
                        </NavLink>
                    ))}
                </nav>
            </aside>
            </div>
            {isOpen ? (
                <div className="fixed h-[100vh] top-0 right-0 z-10 w-[75vw] sm:w-[40vw] md:w-[43vw] dark:bg-[#010409] bg-cyan-950 backdrop-blur-md flex flex-col lg:hidden transition-all duration-700 rounded-tl-xl rounded-bl-xl border-l border-t border-b border-white dark:border-gray-600 ">
                    <div className="w-full px-6 py-4 flex justify-start ">
                        <FaAngleDoubleRight onClick={toggleSidebar} className='dark:text-white text-white text-2xl cursor-pointer' />
                    </div>
                    <hr className="block h-[.1rem] mx-3 bg-gradient-to-r from-gray-500 via-white to-gray-500 dark:bg-gradient-to-r mb-4 dark:from-white/80 dark:via-gray-700 dark:to-white border-0 rounded-full" />

                    <nav className=" flex space-y-4 flex-col lg:hidden">
                        {navItems.map(({ path, icon, label }) => (
                            <NavLink
                                key={path}
                                to={path}
                                className={({ isActive }) =>
                                    isActive
                                        ? `flex items-center text-lg text-cyan-950 font-semibold  dark:text-cyan-200 transition-all duration-100 py-2 dark:hover:bg-gray-900 bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600 rounded-full dark:bg-gradient-to-r dark:from-gray-950 dark:via-gray-700 dark:to-gray-950 ${label === "Application Analytics" ? 'mb-4' : ''} `
                                        : `flex items-center text-lg text-white  dark:text-white hover:bg-white hover:rounded-full hover:text-cyan-950 dark:hover:text-gray-200 transition-all duration-100 py-2 dark:hover:bg-gray-900 ${label === "Application Analytics" ? 'mb-4' : ''} `
                                }
                            >
                                <span className='font-semibold ml-4'>
                                    {icon}
                                </span>
                                <span className="ml-4">{label}</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>
            ) : (
                <div className='h-screen z-10 fixed lg:hidden flex items-center w-10 bg-transparent '>
                    <div className="bg-cyan-950 dark:bg-[#010409] backdrop-blur-lg  h-fit w-fit p-2 rounded-full cursor-pointer" onClick={toggleSidebar}>
                        <FaAngleDoubleLeft className='text-white' />
                    </div>
                </div>
            )}

        </div>
    );
};

export default memo(Sidebar);
