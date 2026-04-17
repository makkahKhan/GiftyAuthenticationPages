// src/redux/slices/authSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RegisterUserRequest } from '../../types/DataInterface';


// Define the shape of the Auth state
export interface AuthState {
  registrationData: RegisterUserRequest | null; // Stores data before OTP verification
}

// Set the initial state
const initialState: AuthState = {
  registrationData: null,
};

// Create the slice using Redux Toolkit
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    storeRegistrationData: (state, action: PayloadAction<RegisterUserRequest>) => {
      state.registrationData = action.payload;
    },
    // Optional: Action to clear data after successful verification or error
    clearRegistrationData: (state) => {
      state.registrationData = null;
    },
  },
});

export const { storeRegistrationData, clearRegistrationData } = authSlice.actions;

export default authSlice.reducer;