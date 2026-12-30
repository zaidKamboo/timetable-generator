import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    message: "",
    type: "",
    show: false,
};

const alertSlice = createSlice({
    initialState,
    name: "alert",
    reducers: {
        showAlert: (_, { payload }) => {
            payload.show = true;
            return payload;
        },
        hideAlert: () => initialState,
    },
});

export const { showAlert, hideAlert } = alertSlice?.actions;
export default alertSlice.reducer;
