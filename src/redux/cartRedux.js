import {createSlice, configureStore} from "@reduxjs/toolkit";

const initialCartState = {
    products: [],
    quantity: 0,
    total: 0
};

const cartSlice = createSlice({
    name: "cart",
    initialState: initialCartState,
    reducers: {
        addProduct:(state, action)=>{
            state.quantity += 1;
            state.products.push(action.payload);
            state.total += action.payload.price;
        },
        deleteFromProducts: (state, action)=>{
            state.quantity -= 1;
            state.products = action.payload;
        },
        clearBag: (state, action)=>{
            state.quantity = 0;
            state.products = [];
            state.total = 0;
        },
        changeTotal: (state, action) =>{
            state.total-=action.payload;
        }
    }
});

const likedSlice = createSlice({
    name: "liked",
    initialState: {quantity: 0, liked:[]},
    reducers: {
        addToLiked: (state, action)=>{
            state.quantity += 1;
            state.liked.push(action.payload);
        },
        deleteFromLiked: (state, action)=>{
            state.quantity -=1;
            state.liked = action.payload;
        },
        clearLiked: (state, action)=>{
            state.quantity = 0;
            state.liked = [];
        }
    }
});

const store = configureStore({
    reducer: {cart: cartSlice.reducer, liked: likedSlice.reducer}
});

export const {addProduct, deleteFromProducts, clearBag, changeTotal} = cartSlice.actions;
export const {addToLiked, deleteFromLiked, clearLiked} = likedSlice.actions;
export default store;