import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { showAlert } from "./alert_slice";
import {
    ADD_MESSAGE_ROUTE,
    dangerAlert,
    GET_MESSAGES_ROUTE,
    successAlert,
} from "../../utils";

const initialState = [];

const messagesSlice = createSlice({
    initialState,
    name: "messages",
    reducers: {
        setMessages: (_, { payload }) => payload,
        resetMessages: () => initialState,
    },
});

export const addMessage = (data, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .post(ADD_MESSAGE_ROUTE, data, { withCredentials: true })
            .then((res) => {
                console.log(res?.data);
                dispatch(showAlert(successAlert(res?.data?.message)));
                navigate("/");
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
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};
export const fetchMessages = () => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(GET_MESSAGES_ROUTE, { withCredentials: true })
            .then((res) => {
                dispatch(setMessages(res?.data?.messages));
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

export const { setMessages, resetMessages } = messagesSlice.actions;

export default messagesSlice?.reducer;
