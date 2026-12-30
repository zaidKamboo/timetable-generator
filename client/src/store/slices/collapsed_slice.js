import { createSlice } from "@reduxjs/toolkit";

const initialState = false;
const collapsedSlice = createSlice({
    initialState,
    name: "collapsed",
    reducers: {
        collapse: () => true,
        uncollapse: () => false,
    },
});
export const { collapse, uncollapse } = collapsedSlice.actions;
export default collapsedSlice.reducer;
