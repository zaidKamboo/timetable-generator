import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { showAlert } from "./alert_slice";
import { resetTestimonial, setTestimonial } from "./testimonial_slice";
import { resetSetting, setSetting } from "./setting_slice";
import { setDarkMode } from "./dark_mode_slice";
import { resetProfile, setProfile } from "./profile_slice";
import {
    dangerAlert,
    LOGIN_ROUTE,
    SIGNUP_ROUTE,
    successAlert,
} from "../../utils";

const initialState = {};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (_, { payload }) => payload,
        resetUser: () => initialState,
    },
});

export const signup = (userData, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        console.log(userData);
        backendHost
            .post(SIGNUP_ROUTE, userData, { withCredentials: true })
            .then((res) => {
                dispatch(setUser(res?.data?.user));
                localStorage.setItem("authToken", res?.data?.token);
                dispatch(showAlert(successAlert(res?.data?.message)));
                navigate("/dashboard");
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
        console.log("Error registering user:", error);
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const login = (userData, navigate, location) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .post(LOGIN_ROUTE, userData, { withCredentials: true })
            .then((res) => {
                dispatch(setUser(res?.data?.user));
                localStorage.setItem("authToken", res?.data?.token);
                dispatch(showAlert(successAlert(res?.data?.message)));
                navigate(location.state?.from?.pathname || "/dashboard");
                if (location?.state?.from?.pathname === "/contactUs") {
                    navigate("/contactUs");
                }
                if (
                    res?.data?.testimonial?._id &&
                    location.state?.from?.pathname === "/addTestimonial"
                ) {
                    dispatch(setTestimonial(res?.data?.testimonial));
                    navigate(`/editTestimonial/${res?.data?.testimonial?._id}`);
                } else {
                    dispatch(resetTestimonial());
                }
                if (res?.data?.setting?._id) {
                    dispatch(setSetting(res?.data?.setting));
                    dispatch(setDarkMode(res?.data?.setting?.darkMode));
                } else {
                    dispatch(resetSetting());
                }
                if (res?.data?.profile?._id) {
                    dispatch(setProfile(res?.data?.profile));
                } else {
                    dispatch(resetProfile());
                }
            })
            .catch((err) => {
                console.log("Inside prom", err);
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log("Inside try");
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const logout = (route, dangerAlert, successAlert) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .post(route, {}, { withCredentials: true })
            .then((res) => {
                console.log(res?.data);
                dispatch(showAlert(successAlert(res?.data?.message)));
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

export const { setUser, resetUser } = userSlice.actions;

export default userSlice.reducer;
