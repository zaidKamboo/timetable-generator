import { configureStore } from "@reduxjs/toolkit";

import alertState from "./slices/alert_slice";
import darkMode from "./slices/dark_mode_slice";
import user from "./slices/user_slice";
import timetables from "./slices/timetables_slice";
import analytics from "./slices/analytics_slice";
import timetable from "./slices/timetable_slice";
import users from "./slices/users_slice";
import messages from "./slices/messages_slice";
import setting from "./slices/setting_slice";
import testimonials from "./slices/testimonials_slice";
import testimonial from "./slices/testimonial_slice";
import profile from "./slices/profile_slice";
import spinner from "./slices/spinner_slice";
import collaborators from "./slices/collaborators_slice";
import collaborator from "./slices/collaborator_slice";
import notifications from "./slices/notifications_slice";
import chat from "./slices/chat_slice";
import topLoadingBar from "./slices/top_loading_bar_slice";
import department from "./slices/department_slice";
import departments from "./slices/departments_slice";
import course from "./slices/course_slice";
import courses from "./slices/courses_slice";
import classs from "./slices/class_slice";
import classes from "./slices/classes_slice";
import collapsed from "./slices/collapsed_slice";

const appStore = configureStore({
    reducer: {
        spinner,
        topLoadingBar,
        alertState,
        darkMode,
        user,
        users,
        timetable,
        timetables,
        analytics,
        messages,
        setting,
        testimonial,
        testimonials,
        profile,
        collaborator,
        collaborators,
        notifications,
        chat,
        department,
        departments,
        course,
        courses,
        class: classs,
        classes,
        collapsed,
    },
});

export default appStore;
