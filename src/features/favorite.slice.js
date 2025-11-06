import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice=createSlice({
    name:"favorite",
    //statemin deyeri initialstatedir
    initialState:{
        list:[]
    },
    reducers:{
        addToFavAction(state,action){
            state.list.push(action.payload)
        },
        removeFromFavAction(state,action) {
            //filter unmuitable istifade edir arrayi ona gore kohne state= yazmaq lazimdir
            state.list=state.list.filter(item=>item.id!==action.payload)
        }
    }
})

//actionlari defaultsuz export edecem(destraction edecem)
export const {addToFavAction,removeFromFavAction} =favoriteSlice.actions;
export default favoriteSlice.reducer;