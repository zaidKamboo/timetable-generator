import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { setCollaborators } from "./collaborators_slice";
import { setTimetable } from "./timetable_slice";
import { showAlert } from "./alert_slice";
import { dangerAlert, REMOVE_COLLABORATOR_ROUTE, successAlert } from "../../utils";

const initialState = {};

const collaboratorSlice = createSlice({
    name: "collaborator",
    initialState,
    reducers: {
        setCollaborator: (_, { payload }) => payload,
        resetCollaborator: () => initialState,
    },
});

export const removeCollaborator = (tid, cid) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .delete(
                `${REMOVE_COLLABORATOR_ROUTE}/${tid}?collaboratorId=${cid}`,
                { withCredentials: true }
            )
            .then((res) => {
                dispatch(setCollaborators(res?.data?.collaborators));
                dispatch(setTimetable(res?.data?.timetable));
                dispatch(showAlert(successAlert(res?.data?.message)));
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

export const { setCollaborator, resetCollaborator } = collaboratorSlice.actions;
export default collaboratorSlice.reducer;
