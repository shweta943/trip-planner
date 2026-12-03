import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import stepperFormReducer from './stepperFormSlice';

export const store = configureStore({
    reducer: {
      user: userReducer,
      stepperFormData: stepperFormReducer
    }
  });
  
 // Infer types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
