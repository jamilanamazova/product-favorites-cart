import { configureStore } from "@reduxjs/toolkit";
import basketReducer from "../features/basket.slice"
import favoriteReducer from "../features/favorite.slice"

//reducer initialstate qaytarir
export const globalStore=configureStore({
    reducer:{
        //cartlist cagiranda initialstate icerisindeki listi verecek
        cartList:basketReducer,
        favList:favoriteReducer
    }
})