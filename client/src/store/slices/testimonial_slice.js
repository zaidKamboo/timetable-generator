import { createSlice } from "@reduxjs/toolkit";

import backendHost from "../../api";
import { hideToploadingBar, showToploadingBar } from "./top_loading_bar_slice";
import { hideSpinner, showSpinner } from "./spinner_slice";
import { showAlert } from "./alert_slice";
import { ADD_TESTIMONIAL_ROUTE, dangerAlert, EDIT_TESTIMONIAL_ROUTE, successAlert } from "../../utils";

const initialState = {};

const testimonialSlice = createSlice({
    initialState,
    name: "testimonial",
    reducers: {
        setTestimonial: (_, { payload }) => payload,
        resetTestimonial: () => initialState,
    },
});

export const updateTestimonial =
    (tid, testimonialData, navigate) => (dispatch) => {
        try {
            dispatch(showToploadingBar());
            dispatch(showSpinner());

            backendHost
                .put(`${EDIT_TESTIMONIAL_ROUTE}/${tid}`, testimonialData, {
                    withCredentials: true,
                })
                .then((res) => {
                    console.log(res?.data);
                    dispatch(showAlert(successAlert(res?.data?.message)));
                    navigate("/");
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
            dispatch(showAlert(dangerAlert(error?.message)));
        }
    };

export const addTestimonial = (data, navigate) => (dispatch) => {
    try {
        dispatch(showToploadingBar());
        dispatch(showSpinner());
        backendHost
            .post(ADD_TESTIMONIAL_ROUTE, data, {
                withCredentials: true,
            })
            .then((res) => {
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
        dispatch(showAlert(dangerAlert(error.message)));
    }
};

export const { setTestimonial, resetTestimonial } = testimonialSlice.actions;
export default testimonialSlice.reducer;
