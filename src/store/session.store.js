import { createSlice } from "@reduxjs/toolkit";
import Enums from "./../constants/Enums";

const initialState = {
  IsLoggedIn: false,
  UserName: "",
  EmailAddress: "",
  Category: Enums.USER_TYPE.CONTRACTOR,
  AccessToken: "",
  UserId: "",
  LastLogOn: "",
  UserRole: "",
  PdId:'',
  IsBetaUser:false
};

const sessionSlice = createSlice({
  name: "SessionData",
  initialState: initialState,
  reducers: {
    Login(state, action) {
      state.IsLoggedIn = true;
      state.UserName = action.payload.UserName;
      state.EmailAddress = action.payload.EmailAddress;
      state.Category = action.payload.Category;
      state.AccessToken = action.payload.AccessToken;
      state.UserId = action.payload.UserId;
      state.LastLogOn = action.payload.LastLogOn;
      state.UserRole = action.payload.UserRole;
      state.IsBetaUser = action.payload.IsBetaUser;
    },
  
    Logout(state, action) {
      state = initialState;
    },
  },
});

export const sessionActions = sessionSlice.actions;
export default sessionSlice.reducer;
