import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { showAlert } from "./alert_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner } from "./spinner_slice";
import {
    ADD_PROFILE_ROUTE,
    dangerAlert,
    DELETE_PROFILE_ROUTE,
    FETCH_PROFILE_ROUTE,
    successAlert,
    UPDATE_PROFILE_ROUTE,
} from "../../utils";

const initialState = {};

const profileSlice = createSlice({
    initialState,
    name: "profile",
    reducers: {
        setProfile: (_, { payload }) => payload,
        resetProfile: () => initialState,
    },
});

export const addProfile =
    ( data, navigate) => (dispatch) => {
        try {
            backendHost
                .post(ADD_PROFILE_ROUTE, data, { withCredentials: true })
                .then((res) => {
                    dispatch(setProfile(res?.data?.profile));
                    dispatch(showAlert(successAlert(res?.data?.message)));
                    navigate("/dashboard");
                })
                .catch((err) => {
                    console.log(err);
                    dispatch(
                        showAlert(dangerAlert(err?.response?.data?.message))
                    );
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

export const fetchProfile = (id) => (dispatch) => {
    try {
        backendHost
            .get(FETCH_PROFILE_ROUTE + `/${id}`, { withCredentials: true })
            .then((res) => {
                console.log(res);
                dispatch(setProfile(res?.data?.profile));
            })
            .catch((err) => {
                console.log(err);
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const deleteProfile =
    (id, navigate) => (dispatch) => {
        try {
            dispatch(showToploadingBar());
            dispatch(showSpinner());
            backendHost
                .delete(DELETE_PROFILE_ROUTE+`/${id}`, {
                    withCredentials: true,
                })
                .then((res) => {
                    dispatch(showAlert(successAlert(res?.data?.message)));
                    navigate("/dashboard");
                })
                .catch((err) => {
                    console.log(err);
                    dispatch(
                        showAlert(dangerAlert(err?.response?.data?.message))
                    );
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

export const updateProfile = (id, data, navigate) => (dispatch) => {
    try {
        backendHost
            .put(UPDATE_PROFILE_ROUTE + `/${id}`, data, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(setProfile(res?.data?.profile));
                dispatch(showAlert(successAlert(res?.data?.message)));
                navigate("/dashboard/profile");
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
        dispatch(showAlert(dangerAlert(error.message)));
    }
};

export const { setProfile, resetProfile } = profileSlice.actions;

export default profileSlice.reducer;
