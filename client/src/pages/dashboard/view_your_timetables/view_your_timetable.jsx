import { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

import Sidebar from '../../../components/dashboard/dashboard_components/sidebar';
import Navbar from '../../../components/common/navbar';
import Footer from '../../../components/common/footer';
import AnalyzeTimetableComponent from '../../../components/dashboard/analytics/analyzeTimetable/analyzeTimetableComponent';
import { fetchTimetable, resetTimetable } from '../../../store/slices/timetable_slice';
import { makeSelectCollapsed, makeSelectTimetable, makeSelectUser } from '../../../store/selectors';
import { showAlert } from '../../../store/slices/alert_slice';
import { warningAlert } from '../../../utils';

const ViewYourTimetable = () => {
    const user = useSelector(makeSelectUser);
    const timetable = useSelector(makeSelectTimetable);
    const [hodSignLoaded, setHodSignLoaded] = useState(false); // State to track if the HOD signature is preloaded
    console.log(timetable);
    const { id } = useParams();
    const collapsed = useSelector(makeSelectCollapsed);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        if (!user?._id) navigate("/");
        else dispatch(fetchTimetable(id));
        return () => dispatch(resetTimetable());
    }, [user, id, dispatch, navigate]);


    useEffect(() => {
        if (timetable?.departmentName?.hodSign) {
            console.log("Preloading image:", timetable.departmentName.hodSign);
            const img = new Image();
            img.src = timetable.departmentName.hodSign;
            img.onload = () => setHodSignLoaded(true);
            img.onerror = () => console.error("Failed to load HOD signature image");
        }
    }, [timetable]);


    const handlePrint = () => {
        if (!hodSignLoaded) {
            dispatch(showAlert(warningAlert("Please wait for the HOD signature to load.")))
            return;
        }
        const printWindow = window.open('', '', 'width=800,height=600');
        if (printWindow) {
            printWindow.document.open();
            printWindow.document.write(`
                <html>
                    <head>
                        <title>Print Timetable</title>
                        <style>
                            @media print {
                                .collaborators, .print-button {
                                    display: none !important;
                                }
                                table {
                                    width: 100%;
                                    border-collapse: collapse;
                                }
                                th, td {
                                    border: 1px solid #ddd;
                                    padding: 12px;
                                    text-align: left;
                                }
                                th {
                                    background-color: #f4f4f4;
                                }
                                body {
                                    font-family: Arial, sans-serif;
                                    margin: 0;
                                    padding: 20px;
                                }
                                .hod-section {
                                    margin-top: 40px;
                                    text-align: left;
                                    font-size: 1rem;
                                }
                                .hod-signature {
                                    width: 150px;
                                    margin-top: 10px;
                                    border: 1px solid #000;
                                }
                                @media (max-width: 640px) {
                                    th, td {
                                        font-size: 0.85rem;
                                        padding: 8px;
                                    }
                                    .hod-section {
                                        font-size: 0.9rem;
                                    }
                                }
                            }
                        </style>
                    </head>
                    <body class="bg-white dark:bg-gray-800 text-black dark:text-white">
                        <div id="print-content">
                            ${document.querySelector('.analyze-timetable').innerHTML}
                        </div>
                        <div class="hod-section">
                            <img src="${timetable?.departmentName?.hodSign}" class="hod-signature" alt="HOD Signature" />
                            <p class="mt-2">${timetable?.departmentName?.hodName}</p>
                            <h3 class="font-semibold text-lg">Head of Department</h3>
                        </div>
                    </body>
                </html>
            `); 
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
        }
    };

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100 dark:bg-gray-900">
            <Sidebar />
            <div className={`flex-1 w-full flex flex-col ${collapsed ? 'lg:ml-[4vw]' : 'lg:ml-[19vw]'}`}>
                <div className="lg:min-h-[87.9vh]">
                    <Navbar />
                    <div className="analyze-timetable">
                        <AnalyzeTimetableComponent />
                    </div>
                    <div className="w-full py-6 flex items-center justify-center">
                        <button
                            onClick={handlePrint}
                            className="print-button mt-4 self-center bg-cyan-900 text-white py-2 px-4 rounded shadow-md hover:bg-cyan-950 transition-colors duration-300"
                            disabled={!hodSignLoaded} // Disable button if image is not loaded
                        >
                            {hodSignLoaded ? 'Print Timetable' : 'Loading...'}
                        </button>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default memo(ViewYourTimetable);
