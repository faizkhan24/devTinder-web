import {configureStore} from '@reduxjs/toolkit';
import userReducer from './userSlice';
import feedReducer from './feedSlice';
import connectionReducer from './connectionSlice'
import requestsReducer from './requestSlice'
import profileReducer from './userProfileSlice'
import themeReducer from './themeSlice'
import notificationReducer from "./notificationSlice";
const appStore = configureStore({
reducer:{
    user: userReducer,
    feed: feedReducer,
    connections: connectionReducer,
    requests: requestsReducer,
    profile:profileReducer,
    theme: themeReducer,
    notifications: notificationReducer,
}
})

export default appStore;