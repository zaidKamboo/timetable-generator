import { memo } from 'react';
import { HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';

const contactInfo = [
    {
        icon: <HiOutlineLocationMarker className="w-6 h-6 text-cyan-950 dark:text-blue-400" />,
        text: "123 Main Street, Anytown, USA"
    },
    {
        icon: <HiOutlineMail className="w-6 h-6 text-cyan-950 dark:text-blue-400" />,
        text: "contact@timetableapp.com"
    },
    {
        icon: <HiOutlinePhone className="w-6 h-6 text-cyan-950 dark:text-blue-400" />,
        text: "(123) 456-7890"
    }
];

const Address = () => {
    return (
        <div className="flex flex-col justify-start space-y-4">
            <div className="text-gray-700 dark:text-gray-300">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-200">Contact Information</h3>
                <p className="mt-2">Feel free to reach out to us through any of the methods below.</p>
            </div>
            {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center">
                    {info.icon}
                    <span className="ml-4 text-gray-900 dark:text-gray-200">{info.text}</span>
                </div>
            ))}
        </div>
    );
};

export default memo(Address);
