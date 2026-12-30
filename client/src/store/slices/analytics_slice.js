import { createSlice } from "@reduxjs/toolkit";

import { showAlert } from "./alert_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import backendHost from "../../api";
import {
    dangerAlert,
    GET_ANALYTICS_ROUTE,
    GET_PROFILE_ANALYTICS_ROUTE,
    GET_SETTINGS_ANALYTICS_ROUTE,
    GET_TESTIMONIAL_ANALYTICS_ROUTE,
} from "../../utils";

const initialState = {};

const analyticsSlice = createSlice({
    name: "analyticsSlice",
    initialState,
    reducers: {
        setAnalytics: (_, { payload }) => payload,
        resetAnalytics: () => initialState,
    },
});

export const fetchAnalytics = () => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_ANALYTICS_ROUTE, { withCredentials: true })
            .then((res) => {
                console.log(res?.data, "FETCHED");
                dispatch(setAnalytics(res?.data?.analyticsData));
            })
            .catch((err) => {
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
                console.log(err);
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

export const fetchProfileAnalytics = () => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_PROFILE_ANALYTICS_ROUTE, { withCredentials: true })
            .then((res) => {
                console.log(res?.data);
                dispatch(setAnalytics(res.data.analytics));
            })
            .catch((err) => {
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

export const fetchTestimonialsAnalytics = () => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_TESTIMONIAL_ANALYTICS_ROUTE, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(setAnalytics(res.data.analytics));
            })
            .catch((err) => {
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

export const fetchSettingAnalytics = () => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_SETTINGS_ANALYTICS_ROUTE, { withCredentials: true })
            .then((res) => {
                console.log(res.data);
                dispatch(setAnalytics(res?.data?.analytics[0]));
            })
            .catch((err) => {
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
                console.log(err);
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.error(error);
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const { setAnalytics, resetAnalytics } = analyticsSlice.actions;

export default analyticsSlice.reducer;
