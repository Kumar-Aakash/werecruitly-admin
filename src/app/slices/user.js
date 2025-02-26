import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setMessage } from "./message";
import { setProgress } from "./loader";

import UserService from "../services/user.service";


export const me = createAsyncThunk(
    "user/me",
    async ({ }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await UserService.me();
            thunkAPI.dispatch(setProgress(100));
            return (response && response.data && response.data.response_body);
        } catch (error) {
            const message = (error.response && error.response.data && error.response.data.response_message) || error.message || error.toString();
            thunkAPI.dispatch(setProgress(100));
            thunkAPI.dispatch(setMessage({ message: message, type: 'error' }));
            return thunkAPI.rejectWithValue(message);
        }
    }
);


const initialState = {
    profile: {}
}


const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(me.rejected, (state, action) => {

            })
            .addCase(me.fulfilled, (state, action) => {
                state.profile = action.payload;
            })           
    }
});


const { reducer } = userSlice;

export default reducer;