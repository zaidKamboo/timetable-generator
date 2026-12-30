import { createSlice } from "@reduxjs/toolkit";

import { showAlert } from "./alert_slice";
import backendHost from "../../api";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import {
    ADD_COLLABORATORS_ROUTE,
    dangerAlert,
    GET_COLLABORATORS_ROUTE,
    successAlert,
} from "../../utils";

const initialState = [];

const collaboratorsSlice = createSlice({
    initialState,
    name: "collaborators",
    reducers: {
        setCollaborators: (_, { payload }) => payload,
        resetCollaborators: () => initialState,
    },
});

export const fetchCollaborators = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(`${GET_COLLABORATORS_ROUTE}/${id}`, {
                withCredentials: true,
            })
            .then((res) => {
                dispatch(setCollaborators(res.data.collaborators));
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

export const addCollaborators = (collaboratorIds, tid, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        console.log(collaboratorIds, tid);
        backendHost
            .post(
                `${ADD_COLLABORATORS_ROUTE}/${tid}`,
                { collaboratorIds },
                { withCredentials: true }
            )
            .then((res) => {
                console.log(res?.data);
                dispatch(showAlert(successAlert(res?.data?.message)));
                navigate("/dashboard/viewYourTimetables");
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

export const { setCollaborators, resetCollaborators } =
    collaboratorsSlice.actions;

export default collaboratorsSlice.reducer;
