import { createSlice } from "@reduxjs/toolkit";

import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import backendHost from "../../api";
import { showAlert } from "./alert_slice";
import {
    dangerAlert,
    GET_USERS_AND_PROILES_ROUTE,
    GET_USERS_ROUTE,
} from "../../utils";

const initialState = [];

const usersSlice = createSlice({
    initialState,
    name: "users",
    reducers: {
        setUsers: (_, { payload }) => payload,
        resetUsers: () => initialState,
    },
});

export const fetchUsersAndProfiles = () => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_USERS_AND_PROILES_ROUTE, { withCredentials: true })
            .then((res) => {
                dispatch(setUsers(res.data.users));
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

export const fetchUsers = () => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_USERS_ROUTE, { withCredentials: true })
            .then((res) => {
                console.log(res?.data);
                dispatch(setUsers(res?.data?.users));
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

export const { setUsers, resetUsers } = usersSlice.actions;

export default usersSlice.reducer;
