import { createSlice } from "@reduxjs/toolkit";
import { getData, setData } from "../Local/localrevise";

const slice = createSlice({
  name: "forms",
  initialState: {
    items: getData(),
  },
  reducers: {
    additems: (state, action) => {
      state.items.push(action.payload);
      setData(state.items);
    },
   deleteitems: (state, action) => {
    state.items = state.items.filter((f)=>f.id !== action.payload);
    setData(state.items);
   },
   updateitems:(state ,action) => {
    state.items = state.items.map((m)=>m.id === action.payload ? {...m,...action.payload} : c );
    setData(state.items);
   }
  },
});

export default slice.reducer;
export const { additems, deleteitems, updateitems } = slice.actions;