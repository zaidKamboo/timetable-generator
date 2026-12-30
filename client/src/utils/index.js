export const DocTitle = "TT Gen . | ";

export const popularTimeSlots = [
    "08:00 - 09:00",
    "09:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 13:00",
    "13:00 - 14:00",
    "14:00 - 15:00",
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
    "20:00 - 21:00",
    "21:00 - 22:00",
    "07:00 - 08:00",
    "07:30 - 08:30",
    "08:30 - 09:30",
    "09:30 - 10:30",
    "10:30 - 11:30",
    "11:30 - 12:30",
    "12:30 - 13:30",
    "13:30 - 14:30",
    "14:30 - 15:30",
    "15:30 - 16:30",
    "16:30 - 17:30",
    "17:30 - 18:30",
    "18:30 - 19:30",
    "19:30 - 20:30",
    "20:30 - 21:30",
    "21:30 - 22:30",
];
export const popularClasses = [
    "FY", // First Year
    "SY", // Second Year
    "TY", // Third Year
    "FYJC", // First Year Junior College (11th Grade)
    "SYJC", // Second Year Junior College (12th Grade)
    "10th", // 10th Grade
    "9th", // 9th Grade
    "8th", // 8th Grade
    "7th", // 7th Grade
    "6th", // 6th Grade
    "5th", // 5th Grade
    "4th", // 4th Grade
    "3rd", // 3rd Grade
    "2nd", // 2nd Grade
    "1st", // 1st Grade
    "EREC", // Example: Electronics Engineering
    "CSE", // Computer Science Engineering
    "MECH", // Mechanical Engineering
    "CIVIL", // Civil Engineering
    "IT", // Information Technology
    "ECE", // Electronics and Communication Engineering
    "EEE", // Electrical and Electronics Engineering
];

export const generateTextColor = (subject) => {
    const hash = subject
        .split("")
        .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const hue = hash % 360;
    return `hsl(${hue}, 70%, 30%)`;
};

export const collapsedSidebarWidth = "15";
export const unCollapsedSidebarWidth = "19";

export const successAlert = (message) => {
    return { type: "success", message };
};

export const dangerAlert = (message) => {
    return { type: "danger", message };
};

export const warningAlert = (message) => {
    return { type: "warning", message };
};

// *** ALL ROUTES ***
export const BACKEND_SERVER_URL = "http://localhost:5000";

export const USER_ROUTES = "/user";
export const LOGIN_ROUTE = USER_ROUTES + "/login";
export const SIGNUP_ROUTE = USER_ROUTES + "/signup";
export const LOGOUT_ROUTE = USER_ROUTES + "/logout";
export const GET_USERS_ROUTE = USER_ROUTES + "/getUsers";
export const GET_USERS_NOTIFICATION_ROUTE = USER_ROUTES + "/getNotifications";
export const GET_USERS_AND_PROILES_ROUTE = USER_ROUTES + "/getUsersAndProfiles";

export const TIMETABLE_ROUTES = "/timetable";
export const CREATE_TIMETABLE_ROUTE = TIMETABLE_ROUTES + "/createTimetable";
export const DELETE_TIMETABLE_ROUTE = TIMETABLE_ROUTES + "/deleteTimetable";
export const GET_ALL_TIMETABLES_ROUTES = TIMETABLE_ROUTES + "/getTimetables";
export const GET_TIMETABLE_ROUTE = TIMETABLE_ROUTES + "/getTimetable";
export const ADD_COLLABORATORS_ROUTE = TIMETABLE_ROUTES + "/addCollaborators";
export const REMOVE_COLLABORATOR_ROUTE =
    TIMETABLE_ROUTES + "/removeCollaborator";
export const GET_COLLABORATORS_ROUTE = TIMETABLE_ROUTES + "/getCollaborators";
export const GET_TIMETABLE_BY_NAMES_ROUTE =
    TIMETABLE_ROUTES + "/getTimetableByNames";

export const SETTINGS_ROUTES = "/setting";
export const GET_SETTING_ROUTE = SETTINGS_ROUTES + "/getSetting";
export const ADD_OR_EDIT_SETTING_ROUTE = SETTINGS_ROUTES + "/addOrEditSetting";

export const TESTIMONIAL_ROUTES = "/testimonial";
export const GET_TESTIMONIAL_ROUTE = TESTIMONIAL_ROUTES + "/getTestimonials";
export const ADD_TESTIMONIAL_ROUTE = TESTIMONIAL_ROUTES + "/addTestimonial";
export const EDIT_TESTIMONIAL_ROUTE = TESTIMONIAL_ROUTES + "/editTestimonial";

export const MESSAGE_ROUTES = "/contact";
export const ADD_MESSAGE_ROUTE = MESSAGE_ROUTES + "/addMessage";
export const GET_MESSAGES_ROUTE = MESSAGE_ROUTES + "/getMessages";

export const ANALYTICS_ROUTES = "/analytics";
export const GET_ANALYTICS_ROUTE = ANALYTICS_ROUTES + "/getAnalytics";
export const GET_TESTIMONIAL_ANALYTICS_ROUTE =
    ANALYTICS_ROUTES + "/getTestimonialsAnalytics";
export const GET_PROFILE_ANALYTICS_ROUTE =
    ANALYTICS_ROUTES + "/getProfileAnalytics";
export const GET_SETTINGS_ANALYTICS_ROUTE =
    ANALYTICS_ROUTES + "/getSettingAnalytics";

export const NOTIFICATION_ROUTES = "/notification";
export const MARK_AS_READ_ROUTE = NOTIFICATION_ROUTES + "/markAsRead";
export const DELETE_NOTIFICATION_ROUTE =
    NOTIFICATION_ROUTES + "/deleteNotification";

const PROFILE_ROUTES = "/profile";
export const ADD_PROFILE_ROUTE = PROFILE_ROUTES + "/addProfile";
export const DELETE_PROFILE_ROUTE = PROFILE_ROUTES + "/deleteProfile";
export const FETCH_PROFILE_ROUTE = PROFILE_ROUTES + "/getProfile";
export const UPDATE_PROFILE_ROUTE = PROFILE_ROUTES + "/updateProfile";

const DEPARTMENT_ROUTES = "/department";
export const ADD_DEPARTMENT_ROUTE = DEPARTMENT_ROUTES + "/addDepartment";
export const EDIT_DEPARTMENT_ROUTE = DEPARTMENT_ROUTES + "/editDepartment";
export const DELETE_DEPARTMENT_ROUTE = DEPARTMENT_ROUTES + "/deleteDepartment";
export const GET_DEPARTMENTS_ROUTE = DEPARTMENT_ROUTES + "/getDepartments";
export const GET_DEPARTMENT_ROUTE = DEPARTMENT_ROUTES + "/getDepartment";

const COURSE_ROUTES = "/course";
export const ADD_COURSE_ROUTE = COURSE_ROUTES + "/addCourse";
export const GET_COURSE_ROUTE = COURSE_ROUTES + "/getCourse";
export const EDIT_COURSE_ROUTE = COURSE_ROUTES + "/editCourse";
export const DELETE_COURSE_ROUTE = COURSE_ROUTES + "/deleteCourse";
export const GET_COURSES_ROUTE = COURSE_ROUTES + "/getCourses";

const CLASS_ROUTES = "/class";
export const ADD_CLASS_ROUTE = CLASS_ROUTES + "/addClass";
export const EDIT_CLASS_ROUTE = CLASS_ROUTES + "/editClass";
export const DELETE_CLASS_ROUTE = CLASS_ROUTES + "/deleteClass";
export const GET_CLASS_ROUTE = CLASS_ROUTES + "/getClass";
export const GET_CLASSES_ROUTE = CLASS_ROUTES + "/getClasses";