import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
// import messagesReducer from "../features/messagesSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // messages: messagesReducer,
  },
});
export default store;
