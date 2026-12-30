import { createSlice } from "@reduxjs/toolkit";

import { showAlert } from "./alert_slice";
import backendHost from "../../api";
import { showToploadingBar, hideToploadingBar } from "./top_loading_bar_slice";
import { showSpinner, hideSpinner } from "./spinner_slice";
import {
    ADD_DEPARTMENT_ROUTE,
    dangerAlert,
    DELETE_DEPARTMENT_ROUTE,
    EDIT_DEPARTMENT_ROUTE,
    GET_DEPARTMENT_ROUTE,
    successAlert,
} from "../../utils";
import { setDepartments } from "./departments_slice";

const initialState = {};

const departmentSlice = createSlice({
    initialState,
    name: "department",
    reducers: {
        setDepartment: (_, { payload }) => payload,
        resetDepartment: () => initialState,
    },
});

export const addDepartment = (data, navigate) => (dispatch) => {
    dispatch(showToploadingBar());
    dispatch(showSpinner());
    try {
        backendHost
            .post(ADD_DEPARTMENT_ROUTE, data, { withCredentials: true })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                navigate("/dashboard/manageDepartments");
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

export const fetchDepartment = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_DEPARTMENT_ROUTE + `/${id}`, { withCredentials: true })
            .then((res) => {
                console.log(res.data);
                dispatch(setDepartment(res.data.department));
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

export const updateDepartment = (id, data, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .put(EDIT_DEPARTMENT_ROUTE + `/${id}`, data, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                navigate("/dashboard/manageDepartments");
            })
            .catch((err) => {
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

export const deleteDepartment = (id) => (dispatch, getState) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .delete(DELETE_DEPARTMENT_ROUTE + `/${id}`, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                const depts = getState().departments;
                const nd = depts?.filter((dept) => dept?._id !== id);
                dispatch(setDepartments(nd));
            })
            .catch((err) => {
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
export const { setDepartment, resetDepartment } = departmentSlice.actions;
export default departmentSlice.reducer;
