import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { showAlert } from "./alert_slice";
import { setTestimonial } from "./testimonial_slice";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { dangerAlert, GET_TESTIMONIAL_ROUTE } from "../../utils";
const initialState = [];

const testimonialsSlice = createSlice({
    initialState,
    name: "testimonials",
    reducers: {
        setTestimonials: (_, { payload }) => payload,
        resetTestimonials: () => initialState,
    },
});

export const fetchTestimonials = (id) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .get(`${GET_TESTIMONIAL_ROUTE}?user=${id}`)
            .then((res) => {
                console.log(res?.data);
                dispatch(setTestimonials(res.data.testimonials));
                dispatch(setTestimonial(res?.data?.testimonial));
            })
            .catch((err) => {
                dispatch(showAlert(dangerAlert(err.response?.data?.message)));
            })
            .finally(() => {
                dispatch(hideToploadingBar());
                dispatch(hideSpinner());
            });
    } catch (err) {
        dispatch(showAlert(dangerAlert(err.message)));
    }
};

export const { setTestimonials } = testimonialsSlice.actions;
export default testimonialsSlice.reducer;
