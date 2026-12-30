import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    messages: [], // Array to store all chat messages
    currentChat: null, // Currently selected chat (e.g., user ID or chat ID)
    users: {}, // Map to store user statuses and info
    loading: false, // To handle loading states if needed
    error: null, // To handle errors if needed
};

const chatSlice = createSlice({
    name: "chat",
    initialState,
    reducers: {
        setMessages: (state, action) => {
            state.messages = action.payload;
        },
        addMessage: (state, action) => {
            state.messages.push(action.payload);
        },
        setCurrentChat: (state, action) => {
            state.currentChat = action.payload;
        },
        setUserStatus: (state, action) => {
            const { userId, status } = action.payload;
            state.users[userId] = status;
        },
        clearMessages: (state) => {
            state.messages = [];
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
        },
    },
});

export const {
    setMessages,
    addMessage,
    setCurrentChat,
    setUserStatus,
    clearMessages,
    setLoading,
    setError,
} = chatSlice.actions;

export default chatSlice.reducer;
