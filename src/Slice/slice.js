import { createSlice } from "@reduxjs/toolkit";
import { getData, setData } from "../Local/local";

const slice = createSlice({
  name: "course",
  initialState: {
    item: getData() || [],
  },

  reducers: {
    addcourse: (state, action) => {
      state.item.push(action.payload);
      setData(state.item);
    },

    deletecourse: (state, action) => {
      state.item = state.item.filter((c) => c.id !== action.payload);
      setData(state.item);
    },

    updatecourse: (state, action) => {
      state.item = state.item.map((c) =>
        c.id === action.payload.id ? { ...c, ...action.payload } : c,
      );
      setData(state.item);
    },

    completeCourse: (state, action) => {
      state.item = state.item.map((c) =>
        c.id === action.payload ? { ...c, completed: true } : c,
      );

      setData(state.item);
    },
  },
});

export const { addcourse, deletecourse, updatecourse, completeCourse } =
  slice.actions;

export default slice.reducer;
