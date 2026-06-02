import { configureStore } from "@reduxjs/toolkit";
import courseslice from '../Slice/slice.js'

export const store = configureStore({
    reducer:{
        course: courseslice,
    },
});
