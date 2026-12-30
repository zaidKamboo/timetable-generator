import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { showAlert } from "./alert_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import {
    CREATE_TIMETABLE_ROUTE,
    dangerAlert,
    DELETE_TIMETABLE_ROUTE,
    GET_TIMETABLE_BY_NAMES_ROUTE,
    GET_TIMETABLE_ROUTE,
    successAlert,
} from "../../utils";
import { setTimetables } from "./timetables_slice";

const initialState = {};

const timetableSlice = createSlice({
    name: "timetable",
    initialState,
    initialState,
    reducers: {
        setTimetable: (_, { payload }) => payload,
        resetTimetable: () => initialState,
    },
});

export const createTimetable = (data, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .post(CREATE_TIMETABLE_ROUTE, data, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(showAlert(successAlert(res?.data?.message)));
                navigate(
                    "/dashboard/viewYourTimetable/" + res?.data?.timetable?._id
                );
            })
            .catch((err) => {
                console.error("Error creating timetable:", err);
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const fetchTimetable = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(`${GET_TIMETABLE_ROUTE}/${id}`, { withCredentials: true })
            .then((res) => {
                dispatch(setTimetable(res?.data?.timetable));
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const updateTimetable = (data, id, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .put(`/timetable/editTimetable/${id}`, data, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(showAlert(successAlert(res?.data?.message)));
                navigate("/dashboard");
            })
            .catch((err) => {
                console.error("Error creating timetable:", err);
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const deleteTimetable = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .delete(`${DELETE_TIMETABLE_ROUTE}/${id}`, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(showAlert(successAlert(res?.data?.message)));
                dispatch(setTimetables(res?.data?.timetables));
            })
            .catch((err) => {
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        const { message } = error;
        dispatch(showAlert(dangerAlert(message)));
    }
};

export const getTimetableByNames = (cname, dname, year) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        console.log(cname, dname, year);
        backendHost
            .get(
                `${GET_TIMETABLE_BY_NAMES_ROUTE}?courseName=${cname}&departmentName=${dname}&className=${year}`,
                { withCredentials: true }
            )
            .then((res) => {
                console.log(res?.data);
                dispatch(setTimetable(res?.data?.timetable));
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const { setTimetable, resetTimetable } = timetableSlice?.actions;

export default timetableSlice.reducer;
