import { createSlice } from "@reduxjs/toolkit";

const basketSlice=createSlice({
    name:"basket",
    //statemin deyeri initialstatedir
    initialState:{
        list:[]
    },
    reducers:{
        addProduct(state,action) {
            const foundProduct=state.list.find(item=>item.id===action.payload.id);
            if(!foundProduct){
                state.list.push({
                    ...action.payload,
                    quantity:1
                });
            }else{
                foundProduct.quantity+=1;
            }

            //push muitable oldugu ucun(kokden deyirsir) state.list yazmaq lazim deyil
            //staten ozunu yox icerisini deyisirik
            // state.list.push(action.payload)
        },
        removeProduct(state,action) {
            //filter unmuitable istifade edir arrayi ona gore kohne state= yazmaq lazimdir
            state.list=state.list.filter(item=>item.id!==action.payload)
        },
        increase(state,action){
            const foundProduct=state.list.find(item=>item.id===action.payload)
            foundProduct.quantity+=1;
        },
        decrease(state,action){
            const foundProduct=state.list.find(item=>item.id===action.payload)
            if(foundProduct.quantity>1){
                foundProduct.quantity-=1;
            }else{
                state.list=state.list.filter(item=>item.id!==action.payload)
            }
        },
        emptyCart(state){
            state.list=[]
        }
    }
})

//actionlari defaultsuz export edecem(destraction edecem)
export const {addProduct,removeProduct,increase,decrease,emptyCart} =basketSlice.actions;
export default basketSlice.reducer;