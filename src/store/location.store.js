import { createSlice } from "@reduxjs/toolkit";
import Enums from "../constants/Enums";

const initialState = {
  NcLocation:''
};

const locationSlice = createSlice({
  name: "locationData",
  initialState: initialState,
  reducers: {
    NcLocation(state, action) {
      state.NcLocation = action.payload
    },
  
    resetLocation(state, action) {
      state = initialState;
    },
  },
});

export const locationActions = locationSlice.actions;
export default locationSlice.reducer;
