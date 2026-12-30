import { createSlice } from "@reduxjs/toolkit";

import { showAlert } from "./alert_slice";
import { dangerAlert, GET_CLASSES_ROUTE } from "../../utils";
import backendHost from "../../api";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";

const initialState = [];
const classesSlice = createSlice({
    name: "classes",
    initialState,
    reducers: {
        setClasses: (_, { payload }) => payload,
        resetClasses: () => initialState,
    },
});

export const fetchClasses = () => (dispatch) => {
    try {
        dispatch(showSpinner());
        dispatch(showToploadingBar());
        backendHost
            .get(GET_CLASSES_ROUTE, { withCredentials: true })
            .then((res) => dispatch(setClasses(res.data.classes)))
            .catch((err) =>
                dispatch(showAlert(dangerAlert(err.response.data.message)))
            )
            .finally(() => {
                dispatch(hideSpinner());
                dispatch(hideToploadingBar());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error.message)));
    }
};
export const { setClasses, resetClasses } = classesSlice.actions;
export default classesSlice.reducer;
