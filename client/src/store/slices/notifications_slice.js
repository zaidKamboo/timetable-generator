import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { showAlert } from "./alert_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import {
    dangerAlert,
    DELETE_NOTIFICATION_ROUTE,
    GET_USERS_NOTIFICATION_ROUTE,
    MARK_AS_READ_ROUTE,
    successAlert,
} from "../../utils";

const notificationsSlice = createSlice({
    name: "notifications",
    initialState: {
        unreadClass: [],
        viewedClass: [],
        unreadCollaboration: [],
        viewedCollaboration: [],
        loading: false,
        error: null,
    },
    reducers: {
        markAsRead: (state, action) => {
            const notificationId = action.payload;
            const notification = state.unreadCollaboration.find(
                (n) => n._id === notificationId
            );
            if (notification) {
                notification.read = true;
                state.viewedCollaboration.push(notification);
                state.unreadCollaboration = state.unreadCollaboration.filter(
                    (n) => n._id !== notificationId
                );
            }
        },
        deleteNotification: (state, { payload }) => {
            const notificationId = payload;
            state.unreadCollaboration = state.unreadCollaboration.filter(
                (n) => n._id !== notificationId
            );
            state.viewedCollaboration = state.viewedCollaboration.filter(
                (n) => n._id !== notificationId
            );
        },
        setClassNotifications: (state, action) => {
            const { unreadClass, viewedClass } = action.payload;
            state.unreadClass = unreadClass;
            state.viewedClass = viewedClass;
        },
        setCollaborationNotifications: (state, { payload }) => {
            const notifications = payload;
            state.unreadCollaboration = notifications.filter((n) => !n.read);
            state.viewedCollaboration = notifications.filter((n) => n.read);
        },
    },
});

export const fetchGeneralNotifications = (id) => (dispatch) => {
    try {
        backendHost
            .get(GET_USERS_NOTIFICATION_ROUTE + `/${id}`, {
                withCredentials: true,
            })
            .then((res) => {
                console.log(res?.data);
                dispatch(setCollaborationNotifications(res.data.notifications));
            })
            .catch((err) => {
                dispatch(showAlert(dangerAlert(err?.response?.data?.message)));
                console.log(err);
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error?.message)));
    }
};

export const markAsReadThunk = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        console.log(id);
        dispatch(showSpinner());
        backendHost
            .put(MARK_AS_READ_ROUTE + `/${id}`, {}, { withCredentials: true })
            .then((res) => {
                console.log(res?.data);
                dispatch(showAlert(successAlert(res?.data?.message)));
                dispatch(markAsRead(id));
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

export const deleteNotificationThunk = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .delete(DELETE_NOTIFICATION_ROUTE + `/${id}`, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(showAlert(successAlert(res?.data?.message)));
                console.log(res?.data);
                dispatch(deleteNotification(id));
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

export const {
    markAsRead,
    deleteNotification,
    setClassNotifications,
    setCollaborationNotifications,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;
