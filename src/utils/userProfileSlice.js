import { createSlice } from "@reduxjs/toolkit";

const userProfileSlice = createSlice(({
    name:'profile',
    initialState:null,
    reducers:{
        addProfile:(state,action)=> action.payload,
        removeProfile:(state,action)=> null
    }
}))

export const {addProfile,removeProfile} = userProfileSlice.actions;
export default userProfileSlice.reducer;