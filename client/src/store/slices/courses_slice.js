import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { dangerAlert, GET_COURSES_ROUTE } from "../../utils";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";

const initialState = [];

const coursesSlice = createSlice({
    initialState,
    name: "courses",
    reducers: {
        setCourses: (_, { payload }) => payload,
        resetCourses: () => initialState,
    },
});

export const fetchCourses = () => (dispatch) => {
    dispatch(showToploadingBar());
    dispatch(showSpinner());
    try {
        backendHost
            .get(GET_COURSES_ROUTE, { withCredentials: true })
            .then((res) => dispatch(setCourses(res.data.courses)))
            .catch((err) =>
                dispatch(showAlert(dangerAlert(err.response.data.message)))
            )
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (error) {
        console.log(error);
        dispatch(showAlert(dangerAlert(error.message)));
    }
};
export const { setCourses, resetCourses } = coursesSlice.actions;
export default coursesSlice.reducer;
