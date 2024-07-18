import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  ProjectId: 0,
  ProjectName: '',
  PhaseId: 0,
  PhaseName: '',
  TowerId: 0,
  TowerName: '',
  FloorId: 0,
  FloorName: '',
  FlatId: 0,
  FlatName: '',
  ContractorId: 0,
  ContractorName: '',
  ActivityId: 0,
  ActivityName: '',
  FilterStatus: false,
  EntryDate: '',
};

const filterSlice = createSlice({
  name: "FilterState",
  initialState: initialState,
  reducers: {
    updateFilterState(state, action) {
      state.ProjectId = action.payload.ProjectId;
      state.ProjectName = action.payload.ProjectName;
      state.PhaseId = action.payload.PhaseId;
      state.PhaseName = action.payload.PhaseName;
      state.TowerId = action.payload.TowerId;
      state.TowerName = action.payload.TowerName;
      state.FloorId = action.payload.FloorId;
      state.FloorName = action.payload.FloorName;
      state.FlatId = action.payload.FlatId;
      state.FlatName = action.payload.FlatName;
      state.ContractorId = action.payload.ContractorId;
      state.ContractorName = action.payload.ContractorName;
      state.ActivityId = action.payload.ActivityId;
      state.ActivityName = action.payload.ActivityName;
      state.FilterStatus = action.payload.FilterStatus;
      state.EntryDate = action.payload.EntryDate;
    },
    resetFilterState(state) {
      state.ProjectId = initialState.ProjectId;
      state.ProjectName = initialState.ProjectName;
      state.PhaseId = initialState.PhaseId;
      state.PhaseName = initialState.PhaseName;
      state.TowerId = initialState.TowerId;
      state.TowerName = initialState.TowerName;
      state.FloorId = initialState.FloorId;
      state.FloorName = initialState.FloorName;
      state.FlatId = initialState.FlatId;
      state.FlatName = initialState.FlatName;
      state.ContractorId = initialState.ContractorId;
      state.ContractorName = initialState.ContractorName;
      state.ActivityId = initialState.ActivityId;
      state.ActivityName = initialState.ActivityName;
      state.FilterStatus = initialState.FilterStatus;
      state.EntryDate = initialState.EntryDate;
    },
  },
});

export const { updateFilterState, resetFilterState } = filterSlice.actions;
export default filterSlice.reducer;
