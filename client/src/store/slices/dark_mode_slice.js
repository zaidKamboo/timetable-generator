import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isDarkMode: false,
};

const darkModeSlice = createSlice({
    name: "darkMode",
    initialState,
    reducers: {
        toggleDarkMode: (state) => {
            state.isDarkMode = !state.isDarkMode;
        },
        setDarkMode: (state, { payload }) => {
            state.isDarkMode = payload;
            return state;
        },
        resetDarkMode: () => initialState,
    },
});

export const { toggleDarkMode, setDarkMode, resetDarkMode } =
    darkModeSlice.actions;
    
export default darkModeSlice?.reducer;
