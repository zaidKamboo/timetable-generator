import { memo } from 'react';
import { Link } from 'react-router-dom';

const StepCard = ({ stepNumber, title, description, linkText, linkTo }) => {
    return (
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-lg transition duration-500">
            <div className="flex justify-center items-center mb-4">
                <span className="text-3xl font-bold text-cyan-950 dark:text-blue-400">{stepNumber}</span>
            </div>
            <h3 className="text-xl font-semibold text-center text-gray-900 dark:text-gray-200 mb-4">{title}</h3>
            <p className="text-center text-gray-700 dark:text-gray-400 mb-4">
                {description}
            </p>
            <div className="text-center">
                <Link to={linkTo} className="text-cyan-950 dark:text-blue-400 hover:underline">
                    {linkText}
                </Link>
            </div>
        </div>
    );
};

export default memo(StepCard);