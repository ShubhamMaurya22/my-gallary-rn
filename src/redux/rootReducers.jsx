import { combineReducers } from "@reduxjs/toolkit";
import userReducer from './reducers/userSlice'
import  themeReducer  from "./reducers/themeSlice";
import  imageReducer  from "./reducers/imageSlice";

const rootReducers = combineReducers({
    user: userReducer,
    theme: themeReducer,
    images: imageReducer
})

export default rootReducers