import { configureStore } from "@reduxjs/toolkit";
import sessionReducer from "./session.store";
import locationStore from "./location.store";

const store = configureStore({
  reducer: { Session: sessionReducer, Locations: locationStore },
});

export default store;
