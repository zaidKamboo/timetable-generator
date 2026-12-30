import { memo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { dangerAlert } from '../../../utils';
import { updateDepartment } from '../../../store/slices/department_slice';
import { showAlert } from '../../../store/slices/alert_slice';
import { makeSelectDepartment } from '../../../store/selectors';

const EditDepartmentForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const department = useSelector(makeSelectDepartment);

    const [formData, setFormData] = useState({
        departmentName: '',
        hodName: '',
        hodSign: null
    });

    const [preview, setPreview] = useState(null); // Initially no preview

    useEffect(() => {
        if (department) {
            // If department data is available, preset form fields
            setFormData({
                departmentName: department.name || '',
                hodName: department.hodName || '',
                hodSign: department.hodSign || null
            });
            setPreview(department.hodSign || null); // Set preview for current HOD signature
        }
    }, [department]);

    const handleChange = e => {
        const { name, value, files } = e.target;
        if (name === 'hodSign') {
            const file = files[0];
            setFormData(prevState => ({
                ...prevState,
                hodSign: file
            }));
            setPreview(URL.createObjectURL(file)); 
        } else {
            setFormData(prevState => ({
                ...prevState,
                [name]: value
            }));
        }
    };

    const validateForm = () => {
        if (!formData.departmentName || !formData.hodName || !formData.hodSign) {
            dispatch(showAlert(dangerAlert("Please fill in all fields and upload HOD signature...")));
            return false;
        }
        return true;
    };

    const handleSubmit = e => {
        e.preventDefault();
        if (validateForm()) {
            const formDataToSend = new FormData();
            formDataToSend.append('departmentName', formData.departmentName);
            formDataToSend.append('hodName', formData.hodName);
            formDataToSend.append('hodSign', formData.hodSign);

            dispatch(updateDepartment(department?._id, formDataToSend, navigate));
        }
    };

    useEffect(() => {
        // Clean up the object URL to avoid memory leaks when a new file is uploaded
        return () => {
            if (preview && typeof preview === 'object') {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-semibold text-cyan-950 dark:text-white mb-6 text-center">
                Update Department
            </h2>

            <div className="flex flex-col">
                <label htmlFor="departmentName" className="text-lg font-medium text-cyan-950 dark:text-white mb-2">
                    Department Name
                </label>
                <input
                    type="text"
                    id="departmentName"
                    name="departmentName"
                    value={formData.departmentName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 dark:text-white border border-cyan-950 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-300 focus:border-transparent outline-none transition duration-300"
                    placeholder="Enter department name"
                    required
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor="hodName" className="text-lg font-medium text-cyan-950 dark:text-white mb-2">
                    HOD Name
                </label>
                <input
                    type="text"
                    id="hodName"
                    name="hodName"
                    value={formData.hodName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 dark:text-white border border-cyan-950 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-300 focus:border-transparent outline-none transition duration-300"
                    placeholder="Enter HOD name"
                    required
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor="hodSign" className="text-lg font-medium text-cyan-950 dark:text-white mb-2">
                    HOD Signature (Image)
                </label>
                <input
                    type="file"
                    id="hodSign"
                    name="hodSign"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-900 dark:text-white border border-cyan-950 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-300 focus:border-transparent outline-none transition duration-300"
                    required
                />
            </div>

            {preview && (
                <div className="flex flex-col items-center">
                    <label className="text-lg font-medium text-cyan-950 dark:text-white mb-2">Preview HOD Signature</label>
                    <img
                        src={typeof preview === 'string' ? preview : URL.createObjectURL(preview)}
                        alt="HOD Signature Preview"
                        className="max-w-xs rounded-md shadow-md"
                    />
                </div>
            )}

            <div className="text-center">
                <button
                    type="submit"
                    className="bg-cyan-950 dark:bg-zinc-950 dark:hover:gray-950 text-white font-semibold rounded-md shadow hover:bg-cyan-900 transition duration-300 focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-300 focus:outline-none w-fit py-3 px-[2rem]"
                >
                    Update Department
                </button>
            </div>
        </form>
    );
};

export default memo(EditDepartmentForm);
