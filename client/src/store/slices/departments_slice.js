import { createSlice } from "@reduxjs/toolkit";

import { showAlert } from "./alert_slice";
import backendHost from "../../api";
import { dangerAlert, GET_DEPARTMENTS_ROUTE } from "../../utils";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";

const initialState = [];

const departmentsSlice = createSlice({
    initialState,
    name: "depts",
    reducers: {
        setDepartments: (_, { payload }) => payload,
        resetDepartments: () => initialState,
    },
});

export const fetchDepartments = () => (dispatch) => {
    try {
        dispatch(showSpinner());
        dispatch(showToploadingBar());
        backendHost
            .get(GET_DEPARTMENTS_ROUTE, { withCredentials: true })
            .then((res) => {
                dispatch(setDepartments(res.data.departments));
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err.response.data.message)));
            })
            .finally(() => {
                dispatch(hideSpinner());
                dispatch(hideToploadingBar());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error.message)));
    }
};
export const { setDepartments, resetDepartments } = departmentsSlice.actions;
export default departmentsSlice.reducer;
