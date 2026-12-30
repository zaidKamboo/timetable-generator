import { useDispatch, useSelector } from 'react-redux';
import { BsMoon, BsSun } from 'react-icons/bs';
import { memo } from 'react';

import { toggleDarkMode } from '../../store/slices/dark_mode_slice';
import { makeSelectDarkMode } from '../../store/selectors';

const DarkModeToggleButton = () => {
    const dispatch = useDispatch();
    const darkMode = useSelector(makeSelectDarkMode);

    return (
        <button
            onClick={() => dispatch(toggleDarkMode())}
            className=" text-start"
        >
            {darkMode ?
                <span className='px-4 py-2 rounded-full lg:hidden flex items-center text-lg text-white hover:text-cyan-950 hover:bg-gradient-to-r hover:from-gray-200 hover:via-gray-400 hover:to-gray-600 dark:hover:bg-gradient-to-r dark:hover:from-slate-800 dark:hover:via-slate-950 dark:hover:to-slate-800 dark:hover:text-gray-200 hover:text-semibold' >
                    <BsSun className='mr-4 dark:text-gray-200 text-xl' />
                    Light Mode
                </span> :
                <span className='px-4 py-2 rounded-full lg:hidden flex items-center text-lg text-white hover:text-cyan-950 hover:bg-gradient-to-r hover:from-gray-200 hover:via-gray-400 hover:to-gray-600 dark:hover:text-gray-200 hover:text-semibold' >
                    <BsMoon className='mr-4 dark:text-gray-200 text-xl' />
                    Dark Mode
                </span>
            }
            {darkMode ?
                <span className='sm-0:hidden lg:block text-white' >
                    <BsSun size={24} />
                </span> :
                <span className='sm-0:hidden lg:block text-white font-bold' >
                    <BsMoon size={24} />
                </span>
            }
        </button>
    );
};

export default memo(DarkModeToggleButton);