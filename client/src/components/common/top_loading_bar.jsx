import { memo, useEffect } from 'react';
import { useSelector } from 'react-redux';
import NProgress from 'nprogress';

import 'nprogress/nprogress.css';

import {
    makeSelectTopLoadingBar,
    makeSelectDarkMode,
} from '../../store/selectors';

// Configure NProgress once
NProgress.configure({
    showSpinner: false,
    trickle: true,
    trickleSpeed: 200,
    minimum: 0.08,
    easing: 'ease',
    speed: 400,
});

const TopLoadingBar = () => {
    const topLoadingBar = useSelector(makeSelectTopLoadingBar);
    const darkMode = useSelector(makeSelectDarkMode);

    // Handle loading state
    useEffect(() => {
        if (topLoadingBar) {
            NProgress.start();
        } else {
            NProgress.done();
        }

        return () => {
            NProgress.done();
        };
    }, [topLoadingBar]);

    // Apply theme to the loading indicator
    useEffect(() => {
        document.documentElement.dataset.progressTheme = darkMode
            ? 'dark'
            : 'light';
    }, [darkMode]);

    return null;
};

export default memo(TopLoadingBar);