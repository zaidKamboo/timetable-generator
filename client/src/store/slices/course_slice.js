import backendHost from "../../api";

import { showAlert } from "./alert_slice";
import { showToploadingBar, hideToploadingBar } from "./top_loading_bar_slice";
import { showSpinner, hideSpinner } from "./spinner_slice";
import { createSlice } from "@reduxjs/toolkit";
import {
    ADD_COURSE_ROUTE,
    dangerAlert,
    DELETE_COURSE_ROUTE,
    EDIT_COURSE_ROUTE,
    GET_COURSE_ROUTE,
    successAlert,
} from "../../utils";
import { setCourses } from "./courses_slice";

const initialState = {};
const courseSlice = createSlice({
    initialState,
    name: "course",
    reducers: {
        setCourse: (_, { payload }) => payload,
        resetCourse: () => initialState,
    },
});
export const fetchCourse = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_COURSE_ROUTE + `/${id}`, { withCredentials: true })
            .then((res) => {
                console.log(res.data);
                dispatch(setCourse(res.data.course));
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err.response.data.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error.message)));
    }
};

export const addCourse = (data, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .post(ADD_COURSE_ROUTE, data, { withCredentials: true })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                navigate("/dashboard/manageCourses");
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err.response.data.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error.message)));
    }
};

export const updateCourse = (id, data, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .put(EDIT_COURSE_ROUTE + `/${id}`, data, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                navigate("/dashboard/manageCourses");
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err.response.data.messsage)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error.message)));
    }
};

export const deleteCourse = (id) => (dispatch, getState) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .delete(DELETE_COURSE_ROUTE + `/${id}`, { withCredentials: true })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                const courses = getState().courses;
                const cors = courses?.filter((course) => course._id !== id);
                dispatch(setCourses(cors));
            })
            .catch((err) => {
                dispatch(showAlert(dangerAlert(err.response.data.messagge)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error.message)));
    }
};


export const { setCourse, resetCourse } = courseSlice.actions;
export default courseSlice.reducer;
