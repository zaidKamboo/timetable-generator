import { createSlice } from "@reduxjs/toolkit";

import { showAlert } from "./alert_slice";
import {
    ADD_CLASS_ROUTE,
    dangerAlert,
    DELETE_CLASS_ROUTE,
    EDIT_CLASS_ROUTE,
    GET_CLASS_ROUTE,
    successAlert,
} from "../../utils";
import backendHost from "../../api";
import { setClasses } from "./classes_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";

const initialState = {};

const classSlice = createSlice({
    initialState,
    name: "class",
    reducers: {
        setClass: (_, { payload }) => payload,
        resetClass: () => initialState,
    },
});

export const fetchClass = (id) => (dispatch) => {
    try {
        dispatch(showSpinner());
        dispatch(showToploadingBar());
        backendHost
            .get(GET_CLASS_ROUTE + `/${id}`, { withCredentials: true })
            .then((res) => {
                dispatch(setClass(res.data.class));
            })
            .catch((err) => {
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

export const addClass = (data, navigate) => (dispatch) => {
    try {
        dispatch(showSpinner());
        dispatch(showToploadingBar());
        backendHost
            .post(ADD_CLASS_ROUTE, data, { withCredentials: true })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                navigate("/dashboard/manageClasses");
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

export const updateClass = (id, data, navigate) => (dispatch) => {
    try {
        dispatch(showSpinner());
        dispatch(showToploadingBar());
        backendHost
            .put(EDIT_CLASS_ROUTE + `/${id}`, data, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                navigate("/dashboard/manageClasses");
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

export const deleteClass = (id) => (dispatch, getState) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .delete(DELETE_CLASS_ROUTE + `/${id}`, { withCredentials: true })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                const cls = getState().classes;
                const nc = cls?.filter((c) => c._id !== id);
                dispatch(setClasses(nc));
            })
            .catch((err) => {
                dispatch(showAlert(dangerAlert(err.response.data.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {}
};

export const { setClass, resetClass } = classSlice.actions;
export default classSlice.reducer;
