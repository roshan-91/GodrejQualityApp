import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  ncPending: 0,
  qhourPending: 0,
  snagPending: 0,
  wirPending: 0,
  ncRejected: 0,
  qhourRejected: 0,
  snagRejected: 0,
  wirRejected: 0,
};

const dashboardSlice = createSlice({
  name: "DashboardState",
  initialState: initialState,
  reducers: {
    updateDashboardState(state, action) {
      state.ncPending = action.payload.ncPending;
      state.qhourPending = action.payload.qhourPending;
      state.snagPending = action.payload.snagPending;
      state.wirPending = action.payload.wirPending;
      state.ncRejected = action.payload.ncRejected;
      state.qhourRejected = action.payload.qhourRejected;
      state.snagRejected = action.payload.snagRejected;
      state.wirRejected = action.payload.wirRejected;
    },
    resetDashboardState(state) {
      state.ncPending = initialState.ncPending;
      state.qhourPending = initialState.qhourPending;
      state.snagPending = initialState.snagPending;
      state.wirPending = initialState.wirPending;
      state.ncRejected = initialState.ncRejected;
      state.qhourRejected = initialState.qhourRejected;
      state.snagRejected = initialState.snagRejected;
      state.wirRejected = initialState.wirRejected;
    },
  },
});

export const { updateDashboardState, resetDashboardState } = dashboardSlice.actions;
export default dashboardSlice.reducer;
