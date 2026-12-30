import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { showAlert } from "./alert_slice";
import { setDarkMode } from "./dark_mode_slice";
import {
    ADD_OR_EDIT_SETTING_ROUTE,
    dangerAlert,
    GET_SETTING_ROUTE,
    successAlert,
} from "../../utils";

const initialState = {};

const settingSlice = createSlice({
    initialState,
    name: "setting",
    reducers: {
        setSetting: (_, { payload }) => payload,
        resetSetting: () => initialState,
    },
});

export const fetchSetting = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_SETTING_ROUTE + `/${id}`, { withCredentials: true })
            .then((res) => {
                dispatch(setSetting(res.data.setting));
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
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const updateSetting = (data, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .post(ADD_OR_EDIT_SETTING_ROUTE, data, { withCredentials: true })
            .then((res) => {
                dispatch(showAlert(successAlert(res.data.message)));
                dispatch(setSetting(data));
                dispatch(setDarkMode(data.darkMode));
                navigate("/dashboard");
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
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const { setSetting, resetSetting } = settingSlice.actions;

export default settingSlice.reducer;
