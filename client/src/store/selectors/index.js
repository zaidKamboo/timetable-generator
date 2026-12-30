import { createSelector } from "reselect";

const selectTopLoadingBar = (state) => state.topLoadingBar;
const selectDarkMode = (state) => state.darkMode.isDarkMode;
const selectAlertState = (state) => state.alertState;
const selectSpinner = (state) => state.spinner;
const selectTestimonials = (state) => state.testimonials;
const selectTestimonial = (state) => state.testimonial;
const selectUser = (state) => state.user;
const selectUsers = (state) => state.users;
const selectProfile = (state) => state.profile;
const selectTimetables = (state) => state.timetables;
const selectTimetable = (state) => state.timetable;
const selectCollaborators = (state) => state.collaborators;
const selectSetting = (state) => state.setting;
const selectAnalytics = (store) => store.analytics;
const selectDepartments = (store) => store.departments;
const selectCourses = (store) => store.courses;
const selectClasses = (store) => store.classes;
const selectCollapsed = (store) => store.collapsed;
const selectMessages = (store) => store.messages;
const selectDeparment = (store) => store.department;
const selectCourse = (store) => store.course;
const selectClass = (store) => store.class;

export const makeSelectTopLoadingBar = createSelector(
    [selectTopLoadingBar],
    (topLoadingBar) => !!topLoadingBar
);

export const makeSelectDarkMode = createSelector(
    [selectDarkMode],
    (darkMode) => !!darkMode
);

export const makeSelectCollapsed = createSelector(
    [selectCollapsed],
    (collapsed) => !!collapsed
);

export const makeSelectAlertState = createSelector(
    [selectAlertState],
    (alertState) => ({ ...alertState })
);

export const makeSelectSpinnerVisibility = createSelector(
    [selectSpinner],
    (spinner) => !!spinner
);

export const selectTopTestimonials = createSelector(
    [selectTestimonials],
    (testimonials) => {
        if (!testimonials || testimonials.length === 0) return [];
        return testimonials
            .slice()
            .sort((a, b) => b.rating - a.rating)
            .slice(0, testimonials.length);
    }
);

export const makeSelectTestimonial = createSelector(
    [selectTestimonial],
    (testimonial) => ({ ...testimonial })
);

export const makeSelectUser = createSelector([selectUser], (user) => ({
    ...user,
}));
export const makeSelectUsers = createSelector([selectUsers], (users) => [
    ...users,
]);

export const makeSelectProfile = createSelector([selectProfile], (profile) => ({
    ...profile,
}));

export const makeSelectTimetables = createSelector(
    [selectTimetables],
    (timetables) => [...timetables]
);

export const makeSelectTimetable = createSelector(
    [selectTimetable],
    (timetable) => ({
        ...timetable,
    })
);

export const makeSelectCollaborators = createSelector(
    [selectCollaborators],
    (collabs) => [...collabs]
);

export const makeSelectSetting = createSelector([selectSetting], (setting) => ({
    ...setting,
}));

export const makeSelectAnalytics = createSelector(
    [selectAnalytics],
    (analytics) => ({ ...analytics })
);

export const makeSelectDepartments = createSelector(
    [selectDepartments],
    (departments) => [...departments]
);

export const makeSelectCourses = createSelector([selectCourses], (courses) => [
    ...courses,
]);
export const makeSelectClasses = createSelector([selectClasses], (classes) => [
    ...classes,
]);

export const makeSelectMessages = createSelector(
    [selectMessages],
    (messages) => [...messages]
);

export const makeSelectDepartment = createSelector(
    [selectDeparment],
    (department) => ({ ...department })
);
export const makeSelectClass = createSelector([selectClass], (c) => ({ ...c }));
export const makeSelectCourse = createSelector([selectCourse], (course) => ({
    ...course,
}));