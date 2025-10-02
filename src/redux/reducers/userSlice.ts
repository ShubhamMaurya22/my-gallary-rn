import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface InitialStateProp {
    userName: string,
    userEmail: string,
    userPhoto: string
    userId: string
}

const initialState: InitialStateProp = {
    userName: '',
    userEmail: '',
    userPhoto: '',
    userId: ''
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addUser: ((state, action:PayloadAction<InitialStateProp>) => {
            state.userEmail = action.payload.userEmail
            state.userName = action.payload.userName
            state.userPhoto = action.payload.userPhoto
            state.userId = action.payload.userId
        }),
        removeUser: (state) => {
            state.userEmail = ''
            state.userName = ''
            state.userPhoto = ''
            state.userId = ''
        }
    }
})

export const {addUser,removeUser} = userSlice.actions

export default userSlice.reducer