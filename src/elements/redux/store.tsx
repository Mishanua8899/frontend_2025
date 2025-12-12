import { configureStore } from '@reduxjs/toolkit'
import presentationReducer from './presentationSlice'

const store = configureStore({
  reducer: {
    presentation: presentationReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;