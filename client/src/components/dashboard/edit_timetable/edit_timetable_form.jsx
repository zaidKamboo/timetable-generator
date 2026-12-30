import { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

import { showAlert } from "../../../store/slices/alert_slice";
import { dangerAlert, popularTimeSlots } from '../../../utils';
import { fetchTimetable, resetTimetable, updateTimetable } from '../../../store/slices/timetable_slice';
import { makeSelectClasses, makeSelectCourses, makeSelectDepartments, makeSelectTimetable, makeSelectTimetables, makeSelectUser } from '../../../store/selectors';
import { hideToploadingBar, showToploadingBar } from '../../../store/slices/top_loading_bar_slice';
import { hideSpinner, showSpinner } from '../../../store/slices/spinner_slice';
import { fetchCourses, resetCourses } from '../../../store/slices/courses_slice';
import { fetchDepartments, resetDepartments } from '../../../store/slices/departments_slice';
import { fetchClasses, resetClasses } from '../../../store/slices/classes_slice';

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const EditTimetableForm = () => {
    const timetables = useSelector(makeSelectTimetables);
    const { id } = useParams();
    const timetable = useSelector(makeSelectTimetable);
    const user = useSelector(makeSelectUser);
    const departments = useSelector(makeSelectDepartments);
    const courses = useSelector(makeSelectCourses);
    const classes = useSelector(makeSelectClasses)
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [filteredClasses, setFilteredClasses] = useState([]);
    const [form, setForm] = useState(timetable?._id ? timetable : {
        departmentName: '',
        className: '',
        courseName: '',
        days: [],
        timeSlots: {},
    });
    const [applyToAllDays, setApplyToAllDays] = useState(false);
    const [errors, setErrors] = useState({
        departmentName: '',
        className: '',
        courseName: '',
        days: '',
        timeSlots: {},
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange = e => {
        const { name, value } = e.target;
        if (name === 'departmentName') {
            const filteredCourses = courses.filter(course => course?.department?.name === value);
            setFilteredCourses(filteredCourses);
            setForm({ ...form, courseName: '', departmentName: value }); 
        } else if (name === 'courseName') {
            const filteredClasses = classes.filter(c => c?.department?.name === form.departmentName && c?.course?.name === value);
            setFilteredClasses(filteredClasses);
            setForm({ ...form, courseName: value, className: '' });
        }
        else {
            setForm({ ...form, [name]: value });
        }

        setErrors({ ...errors, [name]: '' });
    };

    const handleDaysChange = day => {
        setForm((prev) => {
            const updatedDays = prev.days.includes(day)
                ? prev.days.filter(d => d !== day)
                : [...prev.days, day];
            const updatedTimeSlots = { ...prev.timeSlots };

            if (prev.days.includes(day)) {
                delete updatedTimeSlots[day];
            }
            const newApplyToAllDays = updatedDays.length === daysOfWeek.length;
            setApplyToAllDays(newApplyToAllDays);
            return {
                ...prev,
                days: updatedDays,
                timeSlots: updatedTimeSlots,
            };
        });
    };

    const handleTimeSlotChange = (day, index, e) => {
        const { name, value } = e.target;
        setForm(prevForm => {
            const updatedTimeSlots = { ...prevForm.timeSlots };
            updatedTimeSlots[day] = updatedTimeSlots[day].map((slot, slotIndex) =>
                slotIndex === index ? { ...slot, [name]: value } : slot
            );
            return { ...prevForm, timeSlots: updatedTimeSlots };
        });
    };

    const handleApplyToAllDaysTimeSlotChange = (index, e) => {
        const { name, value } = e.target;
        const updatedTimeSlots = { ...form.timeSlots };
        const baseTimeSlots = updatedTimeSlots['allDays'] || [];

        baseTimeSlots[index][name] = value;
        updatedTimeSlots['allDays'] = baseTimeSlots;

        if (applyToAllDays) {
            daysOfWeek.forEach(day => {
                updatedTimeSlots[day] = updatedTimeSlots[day] || [];
                updatedTimeSlots[day][index] = { ...updatedTimeSlots['allDays'][index] };
            });
        }

        setForm(prevForm => ({
            ...prevForm,
            timeSlots: updatedTimeSlots,
        }))
    };

    const addTimeSlot = day => {
        setForm(prevForm => {
            const updatedTimeSlots = {
                ...prevForm.timeSlots,
                [day]: [...(prevForm.timeSlots[day] || []), { startTime: '', endTime: '', subject: '', classroom: '' }]
            };
            return {
                ...prevForm,
                timeSlots: updatedTimeSlots
            };
        });
    };

    const addApplyToAllDaysTimeSlot = () => {
        const updatedTimeSlots = JSON.parse(JSON.stringify(form.timeSlots));

        if (!Array.isArray(updatedTimeSlots['allDays'])) {
            updatedTimeSlots['allDays'] = [];
        }

        updatedTimeSlots['allDays'].push({ startTime: '', endTime: '', subject: '', classroom: '', credits: 0 });

        if (applyToAllDays) {
            form.days.forEach(day => {
                if (!Array.isArray(updatedTimeSlots[day])) {
                    updatedTimeSlots[day] = [];
                }
                updatedTimeSlots[day].push({ ...updatedTimeSlots['allDays'][updatedTimeSlots['allDays'].length - 1] });
            });
        }
        setForm(prevForm => ({
            ...prevForm,
            timeSlots: updatedTimeSlots
        }));
    };

    const validateForm = () => {
        let valid = true;
        const newErrors = {
            departmentName: '',
            className: '',
            courseName: '',
            days: '',
            timeSlots: {},
        };

        if (!form?.departmentName?.trim()) {
            newErrors.departmentName = 'Department Name is required';
            valid = false;
        }

        if (!form?.className) {
            newErrors.className = 'Class Name is required';
            valid = false;
        }

        if (!form?.courseName?.trim()) {
            newErrors.courseName = 'Course Name is required';
            valid = false;
        }

        if (form?.days?.length === 0) {
            newErrors.days = 'Please select at least one day';
            valid = false;
        } else {
            form?.days?.forEach(day => {
                if (!form?.timeSlots[day] || form?.timeSlots[day].length === 0) {
                    newErrors.timeSlots[day] = 'Please add at least one time slot for ' + day;
                    valid = false;
                } else {
                    form?.timeSlots[day]?.forEach((slot, index) => {
                        let totalNoOfLecs = 0;
                        for (const [dayKey, value] of Object?.entries(form?.timeSlots)) {
                            if (dayKey !== "allDays") {
                                value?.forEach(ele => {
                                    if (ele?.subject === slot?.subject) {
                                        totalNoOfLecs += 1;
                                    }
                                });
                            }
                        }

                        if (!slot?.startTime || !slot?.endTime || !slot?.subject || !slot?.classroom) {
                            newErrors.timeSlots[day] = newErrors?.timeSlots[day] || {};
                            newErrors.timeSlots[day][index] = 'All fields (Start Time, End Time, Subject, Classroom) must be filled';
                            valid = false;
                        } else if (slot?.startTime >= slot?.endTime) {
                            newErrors.timeSlots[day] = newErrors?.timeSlots[day] || {};
                            newErrors.timeSlots[day][index] = 'End time must be greater than start time';
                            valid = false;
                        } else if (form?.departmentName === "BCA") {
                            const startTime = new Date(`1970-01-01T${slot?.startTime}:00`);
                            const endTime = new Date(`1970-01-01T${slot?.endTime}:00`);
                            const timeDifference = (endTime - startTime) / 60000;
                            if (timeDifference < 50) {
                                newErrors.timeSlots[day] = newErrors?.timeSlots[day] || {};
                                newErrors.timeSlots[day][index] = 'Time slot duration should be at least 50 minutes for BCA department';
                                valid = false;
                            }
                        }

                        form?.timeSlots[day]?.forEach((otherSlot, otherIndex) => {
                            if (index !== otherIndex) {
                                const otherStartTime = new Date(`1970-01-01T${otherSlot?.startTime}:00`);
                                const otherEndTime = new Date(`1970-01-01T${otherSlot?.endTime}:00`);
                                const startTime = new Date(`1970-01-01T${slot?.startTime}:00`);
                                const endTime = new Date(`1970-01-01T${slot?.endTime}:00`);
                                if (
                                    (startTime < otherEndTime && endTime > otherStartTime) ||
                                    (endTime > otherStartTime && endTime <= otherEndTime) ||
                                    (startTime <= otherStartTime && endTime >= otherEndTime)
                                ) {
                                    newErrors.timeSlots[day] = newErrors?.timeSlots[day] || {};
                                    newErrors.timeSlots[day][index] = 'Time slots should not overlap';
                                    valid = false;
                                }
                            }
                        });
                        timetables?.forEach(timetable => {
                            if (timetable?.departmentName?.name !== form?.departmentName || timetable?.courseName?.name !== form?.courseName) {
                                timetable?.timeSlots[day]?.forEach(existingSlot => {
                                    const existingStartTime = new Date(`1970-01-01T${existingSlot?.startTime}:00`);
                                    const existingEndTime = new Date(`1970-01-01T${existingSlot?.endTime}:00`);
                                    const startTime = new Date(`1970-01-01T${slot?.startTime}:00`);
                                    const endTime = new Date(`1970-01-01T${slot?.endTime}:00`);
                                    if (
                                        slot?.classroom === existingSlot?.classroom &&
                                        ((startTime < existingEndTime && endTime > existingStartTime) ||
                                            (endTime > existingStartTime && endTime <= existingEndTime) ||
                                            (startTime <= existingStartTime && endTime >= existingEndTime))
                                    ) {
                                        newErrors.timeSlots[day] = newErrors?.timeSlots[day] || {};
                                        newErrors.timeSlots[day][index] = 'Classroom is occupied by another department/course during this time slot';
                                        valid = false;
                                    }
                                });
                            }
                        });
                    });
                }
            });
        }

        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = e => {
        try {
            e.preventDefault();
            const completeForm = { ...form };
            let did = departments?.filter(d => d?.name === completeForm.departmentName)[0]?._id;
            let cid = courses?.filter(c => c?.name === completeForm?.courseName && c?.department?.name === completeForm?.departmentName)[0]?._id;
            const clid = classes?.filter(c => c?.name === completeForm.className && c?.course?.name === completeForm.courseName && c?.department?.name === completeForm?.departmentName)[0]?._id;
            let data = { ...completeForm, departmentName: did, courseName: cid, className: clid };
            if (validateForm()) dispatch(updateTimetable(data, timetable?._id, navigate));
        } catch (error) {
            dispatch(showAlert(dangerAlert(error?.message)))
        }
    };

    const handleApplyToAllDaysChange = () => {
        setApplyToAllDays(prev => {
            const newApplyToAllDays = !prev;
            if (newApplyToAllDays) {
                setForm(prevForm => ({
                    ...prevForm,
                    days: [...daysOfWeek],
                }));
            } else {
                setForm(prevForm => ({
                    ...prevForm,
                    days: [],
                    timeSlots: {},
                }));
            }
            return newApplyToAllDays;
        });
    };

    const removeTimeSlot = (day, index) => {
        const updatedTimeSlots = { ...form.timeSlots };
        updatedTimeSlots[day] = updatedTimeSlots[day].filter((_, i) => i !== index);
        setForm({ ...form, timeSlots: updatedTimeSlots });
    };

    const handleSelectedTimeSlotChange = (e, day, index) => {
        const timeSlots = e.target.value?.split(" ");
        setForm(prevForm => {
            const updatedTimeSlots = { ...prevForm.timeSlots };
            updatedTimeSlots[day] = updatedTimeSlots[day].map((slot, slotIndex) =>
                slotIndex === index ? { ...slot, ["startTime"]: timeSlots[0], ["endTime"]: timeSlots[timeSlots.length - 1] } : slot
            );
            return { ...prevForm, timeSlots: updatedTimeSlots };
        });
    }
    const handleApplySelectedTimeToAlldaysSlotChange = (e, index) => {
        const timeSlots = e.target.value?.split(" ")
        const updatedTimeSlots = { ...form.timeSlots };
        const baseTimeSlots = updatedTimeSlots['allDays'] || [];

        baseTimeSlots[index]['startTime'] = timeSlots[0];
        baseTimeSlots[index]['endTime'] = timeSlots[timeSlots?.length - 1];
        updatedTimeSlots['allDays'] = baseTimeSlots;

        if (applyToAllDays) {
            daysOfWeek.forEach(day => {
                updatedTimeSlots[day] = updatedTimeSlots[day] || [];
                updatedTimeSlots[day][index] = { ...updatedTimeSlots['allDays'][index] };
            });
        }

        setForm(prevForm => ({
            ...prevForm,
            timeSlots: updatedTimeSlots,
        }));
    }


    useEffect(() => { (!user?.name) && navigate("/") }, [user]);
    useEffect(() => {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        dispatch(fetchDepartments());
        dispatch(fetchCourses());
        dispatch(fetchClasses());
        dispatch(fetchTimetable(id))
        setFilteredClasses(classes);
        setFilteredCourses(courses);
        dispatch(hideToploadingBar());
        dispatch(hideSpinner());
        return () => {
            dispatch(resetCourses());
            dispatch(resetDepartments());
            dispatch(resetClasses());
            dispatch(resetTimetable());
        }
    }, [])

    useEffect(() => {
        if (timetable && departments.length && courses.length && classes.length) {
            const d = departments.find(d => d?._id === timetable?.departmentName?._id);
            const a = courses.find(c => c?._id === timetable?.courseName?._id);
            const c = classes.find(cl => cl?._id === timetable?.className?._id);

            let e = {
                target: {
                    name: "courseName",
                    value: a?.name,
                }
            }
            handleChange(e);
            e = {
                target: {
                    name: "departmentName",
                    value: d?.name,
                }
            }
            handleChange(e);
            setForm(prevForm => ({
                ...prevForm, 
                departmentName: d?.name || '',
                courseName: a?.name || '',
                className: c?.name || ''
            }));
        }
    }, [timetable, id, departments, courses, classes]);



    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <div className="mb-4">
                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2" htmlFor="departmentName">
                    Department Name
                </label>
                <select
                    id="departmentName"
                    name="departmentName"
                    value={form?.departmentName || ""}
                    onChange={handleChange}
                    className={`w-full p-2 border rounded ${errors.departmentName ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200 focus:outline-none`}
                    required
                >
                    <option value="">Select Department</option>

                    {departments?.map(({ name }, idx) => (
                        <option key={idx} value={name}>
                            {name}
                        </option>
                    ))}
                </select>

                {errors.departmentName && <p className="text-red-500 text-sm mt-1">{errors.departmentName}</p>}
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2" htmlFor="courseName">
                    Course Name
                </label>
                <select
                    id="courseName"
                    name="courseName"
                    value={form?.courseName || ''}
                    onChange={handleChange}
                    className={`w-full p-2 border rounded ${errors.courseName ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                    required
                >
                    <option value="">Select Course</option>
                    {
                        filteredCourses?.map(({ name }, idx) => (
                            <option key={idx} value={name}>
                                {name}
                            </option>
                        ))
                    }
                </select>

                {errors.courseName && <p className="text-red-500 text-sm mt-1">{errors.courseName}</p>}
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2" htmlFor="className">Class Name</label>
                <select
                    id="className"
                    name="className"
                    value={form?.className || ''}
                    onChange={handleChange}
                    className={`w-full p-2 border rounded ${errors.className ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 shadow-none  rounded-md dark:text-gray-200 dark:border-gray-600 focus:outline-none  `}
                    required
                >
                    <option value="" disabled>Select a class</option>
                    {
                        filteredClasses?.map(({ name }, index) =>
                            <option key={index} value={name} >{name}</option>
                        )
                    }
                </select>
                {errors.className && <p className="text-red-500 text-sm mt-1">{errors.className}</p>}
            </div>



            <div className="mb-4">
                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">Select Days</label>
                <div className="flex flex-wrap">
                    {daysOfWeek.map((day) => (
                        <label key={day} className="flex items-center mr-4 mb-2">
                            <input
                                type="checkbox"
                                name="days"
                                value={day}
                                checked={form.days.includes(day)}
                                onChange={() => handleDaysChange(day)}
                                className="form-checkbox h-5 w-5 text-blue-600 dark:text-blue-500 dark:bg-gray-900 dark:border-gray-600"
                            />
                            <span className="ml-2 text-gray-700 dark:text-gray-200">{day}</span>
                        </label>
                    ))}
                </div>
                {errors.days && <p className="text-red-500 text-sm mt-1">{errors.days}</p>}
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-2">Apply same time slots to all selected days?</label>
                <input
                    type="checkbox"
                    name="applyToAllDays"
                    checked={applyToAllDays}
                    onChange={handleApplyToAllDaysChange}
                    className="form-checkbox h-5 w-5 text-blue-600 dark:text-blue-500 dark:bg-gray-900 dark:border-gray-600"
                />
            </div>
            {form.days.map(day => (
                <div key={day} className="mb-4">
                    <h3 className="text-gray-700 dark:text-gray-200 font-semibold mb-2">{day} Time Slots</h3>
                    {(form.timeSlots[day] || []).map((slot, index) => (
                        <div key={index} className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-2">
                            <div className=' h-fit w-full'>
                                <label className="block text-ellipsis text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`startTime-${day}-${index}`}>TIme Slot</label>
                                <select defaultValue="Select a timeslot" name="" id="" onChange={(e) => handleSelectedTimeSlotChange(e, day, index)} className={`w-full p-2 py-[.7rem] border roundedv border-gray-300  dark:bg-gray-900 shadow-none dark:focus:outline-none  dark:border-gray-600 rounded-md dark:text-gray-200`} >

                                    {popularTimeSlots?.map((timeSlot, index) => <option value={timeSlot} key={index} >{timeSlot}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`startTime-${day}-${index}`}>Start Time</label>
                                <input
                                    type="time"
                                    id={`startTime-${day}-${index}`}
                                    name="startTime"
                                    value={slot.startTime}
                                    onChange={(e) => handleTimeSlotChange(day, index, e)}
                                    className={`w-full p-2 border rounded ${errors.timeSlots[day]?.[index]?.startTime ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                                    required
                                />
                                {errors.timeSlots[day]?.[index]?.startTime && <p className="text-red-500 text-sm mt-1">{errors.timeSlots[day][index].startTime}</p>}
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`endTime-${day}-${index}`}>End Time</label>
                                <input
                                    type="time"
                                    id={`endTime-${day}-${index}`}
                                    name="endTime"
                                    value={slot.endTime}
                                    onChange={(e) => handleTimeSlotChange(day, index, e)}
                                    className={`w-full p-2 border rounded ${errors.timeSlots[day]?.[index]?.endTime ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                                    required
                                />
                                {errors.timeSlots[day]?.[index]?.endTime && <p className="text-red-500 text-sm mt-1">{errors.timeSlots[day][index].endTime}</p>}
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`subject-${day}-${index}`}>Subject</label>
                                <input
                                    type="text"
                                    id={`subject-${day}-${index}`}
                                    name="subject"
                                    value={slot.subject}
                                    onChange={(e) => handleTimeSlotChange(day, index, e)}
                                    className={`w-full p-2 border rounded ${errors.timeSlots[day]?.[index]?.subject ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                                    required
                                />
                                {errors.timeSlots[day]?.[index]?.subject && <p className="text-red-500 text-sm mt-1">{errors.timeSlots[day][index].subject}</p>}
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`classroom-${day}-${index}`}>Classroom</label>
                                <input
                                    type="text"
                                    id={`classroom-${day}-${index}`}
                                    name="classroom"
                                    value={slot.classroom}
                                    onChange={(e) => handleTimeSlotChange(day, index, e)}
                                    className={`w-full p-2 border rounded ${errors.timeSlots[day]?.[index]?.classroom ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                                    required
                                />
                                {errors.timeSlots[day]?.[index]?.classroom && <p className="text-red-500 text-sm mt-1">{errors.timeSlots[day][index].classroom}</p>}
                            </div>
                            <button
                                type="button"
                                onClick={() => removeTimeSlot(day, index)}
                                className="px-4 h-fit sm-0:w-fit md:w-full lg:mt-[1.8rem] md:mt-[1.8rem] py-[.6rem] bg-red-500 text-white rounded hover:bg-red-600 dark:bg-red-700 dark:hover:bg-red-800"
                            >
                                Remove
                            </button>
                            {errors.timeSlots[day]?.[index] && <p className="text-red-500 text-sm mt-1">{errors.timeSlots[day][index]}</p>}
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={() => addTimeSlot(day)}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-800"
                    >
                        Add Time Slot
                    </button>
                </div>
            ))}
            {/* All days time slots */}
            {applyToAllDays && (
                <div className="mb-4">
                    <h3 className="text-gray-700 dark:text-gray-200 font-semibold mb-2">All Days Time Slots</h3>
                    {(form.timeSlots['allDays'] || []).map((slot, index) => (
                        <div key={index} className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-2">
                            <div className=' h-fit w-full'>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`startTime-${index}`}>Select TIme Slot</label>
                                <select defaultValue="Select a timeslot" name="" id="" onChange={(e) => handleApplySelectedTimeToAlldaysSlotChange(e, index)} className={`w-full p-2 py-[.7rem] border roundedv border-gray-300  dark:bg-gray-900 shadow-none dark:focus:outline-none  dark:border-gray-600 rounded-md dark:text-gray-200`} >
                                    {popularTimeSlots?.map((timeSlot, index) => <option value={timeSlot} key={index} >{timeSlot}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`allDays-startTime-${index}`}>Start Time</label>
                                <input
                                    type="time"
                                    id={`allDays-startTime-${index}`}
                                    name="startTime"
                                    value={slot.startTime}
                                    onChange={(e) => handleApplyToAllDaysTimeSlotChange(index, e)}
                                    className={`w-full p-2 border rounded ${errors.timeSlots.allDays?.[index]?.startTime ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                                    required
                                />
                                {errors.timeSlots.allDays?.[index]?.startTime && <p className="text-red-500 text-sm mt-1">{errors.timeSlots.allDays[index].startTime}</p>}
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`allDays-endTime-${index}`}>End Time</label>
                                <input
                                    type="time"
                                    id={`allDays-endTime-${index}`}
                                    name="endTime"
                                    value={slot.endTime}
                                    onChange={(e) => handleApplyToAllDaysTimeSlotChange(index, e)}
                                    className={`w-full p-2 border rounded ${errors.timeSlots.allDays?.[index]?.endTime ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                                    required
                                />
                                {errors.timeSlots.allDays?.[index]?.endTime && <p className="text-red-500 text-sm mt-1">{errors.timeSlots.allDays[index].endTime}</p>}
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`allDays-subject-${index}`}>Subject</label>
                                <input
                                    type="text"
                                    id={`allDays-subject-${index}`}
                                    name="subject"
                                    value={slot.subject}
                                    onChange={(e) => handleApplyToAllDaysTimeSlotChange(index, e)}
                                    className={`w-full p-2 border rounded ${errors.timeSlots.allDays?.[index]?.subject ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                                    required
                                />
                                {errors.timeSlots.allDays?.[index]?.subject && <p className="text-red-500 text-sm mt-1">{errors.timeSlots.allDays[index].subject}</p>}
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-200 font-semibold mb-1" htmlFor={`allDays-classroom-${index}`}>Classroom</label>
                                <input
                                    type="text"
                                    id={`allDays-classroom-${index}`}
                                    name="classroom"
                                    value={slot.classroom}
                                    onChange={(e) => handleApplyToAllDaysTimeSlotChange(index, e)}
                                    className={`w-full p-2 border rounded ${errors.timeSlots.allDays?.[index]?.classroom ? 'border-red-500' : 'border-gray-300'} dark:bg-gray-900 dark:border-gray-600 dark:text-gray-200`}
                                    required
                                />
                                {errors.timeSlots.allDays?.[index]?.classroom && <p className="text-red-500 text-sm mt-1">{errors.timeSlots.allDays[index].classroom}</p>}
                            </div>
                            <button
                                type="button"
                                onClick={() => removeTimeSlot('allDays', index)}
                                className="px-4 h-fit sm-0:w-fit md:w-full lg:mt-[1.8rem] md:mt-[1.8rem] py-[.6rem] bg-red-500 text-white rounded hover:bg-red-600 dark:bg-red-700 dark:hover:bg-red-800"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={addApplyToAllDaysTimeSlot}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-800"
                    >
                        Add Time Slot for All Days
                    </button>
                </div>
            )}
            <button
                type="submit"
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 dark:bg-green-700 dark:hover:bg-green-800"
            >
                Update Timetable
            </button>
        </form>
    );
};

export default memo(EditTimetableForm);