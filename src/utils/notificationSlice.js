import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notifications",
  initialState: {
    list: [],
    unreadCount: 0,
  },
  reducers: {
    setNotifications: (state, action) => {
      state.list = action.payload;
      state.unreadCount = action.payload.filter((n) => !n.read).length;
    },
    markAllAsRead: (state) => {
      state.list = state.list.map((n) => ({ ...n, read: true }));
      state.unreadCount = 0;
    },
    resetNotifications(state) {
  state.list = [];
  state.unreadCount = 0;
}

  },
});

export const { setNotifications, markAllAsRead,resetNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
