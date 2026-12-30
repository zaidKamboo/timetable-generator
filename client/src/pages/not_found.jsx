import { memo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

const NotFound = () => {
    useEffect(() => {
        document.title = "404 ! Not Found."
    }, [])
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 dark:bg-gray-900">
            <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
            >
                <FaExclamationTriangle className="text-yellow-500 dark:text-yellow-300 text-9xl" />
            </motion.div>
            <motion.h1
                className="text-6xl font-bold text-gray-900 dark:text-white mb-4"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                404
            </motion.h1>
            <motion.p
                className="text-xl text-gray-700 dark:text-gray-300 mb-4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                The page you're looking for cannot be found.
            </motion.p>
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
            >
                <Link to="/" className="flex items-center text-indigo-600 dark:text-indigo-400 hover:underline">
                    <FaHome className="mr-2" />
                    Go back to Home
                </Link>
            </motion.div>
        </div>
    );
};

export default memo(NotFound);
