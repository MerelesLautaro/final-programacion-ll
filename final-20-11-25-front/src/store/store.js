import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import notesReducer from "./notes/notesSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    notes: notesReducer,
  },
});

export default store;