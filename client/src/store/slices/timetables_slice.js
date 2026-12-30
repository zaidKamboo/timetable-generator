import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { showAlert } from "./alert_slice";
import { dangerAlert, GET_ALL_TIMETABLES_ROUTES } from "../../utils";

const initialState = [];

const timetablesSlice = createSlice({
    initialState,
    name: "timetable",
    reducers: {
        setTimetables: (state, action) => {
            return action?.payload;
        },
        resetTimetables: () => {
            return initialState;
        },
    },
});

export const fetchAllTimetables = () => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_ALL_TIMETABLES_ROUTES, { withCredentials: true })
            .then((res) => {
                console.log(res.data);
                dispatch(setTimetables(res?.data?.timetables));
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
                dispatch(setTimetables([]));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        dispatch(setTimetables([]));
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const getUserTimetables = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_ALL_TIMETABLES_ROUTES + `/${id}`, {
                withCredentials: true,
            })
            .then((res) => {
                console.log(res?.data);
                dispatch(setTimetables(res?.data?.timetables));
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
                dispatch(setTimetables([]));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.error("Error fetching timetables:", error);
        dispatch(showAlert({ type: "danger", message: error?.message }));
        dispatch(setTimetables([]));
    }
};

export const { setTimetables, resetTimetables } = timetablesSlice?.actions;
export default timetablesSlice.reducer;
