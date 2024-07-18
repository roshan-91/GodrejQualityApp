import { configureStore } from "@reduxjs/toolkit";
import sessionReducer from "./session.store";
import locationStore from "./location.store";
import filterStore from './filter.store'


const store = configureStore({
  reducer: { Session: sessionReducer, Locations: locationStore , FilterStore:filterStore },
});

export default store;
