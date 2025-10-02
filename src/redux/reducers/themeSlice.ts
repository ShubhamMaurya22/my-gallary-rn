import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootType } from "../store";

export type InitialStateProp = {
    currentTheme : string
}

const initialState :InitialStateProp = {
    currentTheme: 'light'
}

export const themeSlice = createSlice({
    name:'theme',
    initialState,
    reducers: {
        toggleTheme: ((state, action: PayloadAction<InitialStateProp>) => {
            state.currentTheme = action.payload.currentTheme
        })
    }
})

export const {toggleTheme} = themeSlice.actions

export default themeSlice.reducer

export const currentTheme = (state: RootType) => state.theme.currentTheme
