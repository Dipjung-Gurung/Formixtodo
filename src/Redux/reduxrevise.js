import { configureStore } from "@reduxjs/toolkit";
import formReducers from '../Slice/slicerevise'

export const store = configureStore({
    reducer: {
        forms: formReducers,
    },
})