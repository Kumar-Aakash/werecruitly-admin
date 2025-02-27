import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setMessage } from "./message";
import { setProgress } from "./loader";

import AdministratorService from "../services/administrator.service";



export const dashboardSummary = createAsyncThunk(
    "auth/dashboardSummary",
    async ({ }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.dashboardSummary();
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
    summary: {}
}


const administratorSlice = createSlice({
    name: 'administrator',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(dashboardSummary.rejected, (state, action) => {

            })
            .addCase(dashboardSummary.fulfilled, (state, action) => {
                state.summary = action.payload;
            })

    }
});


const { reducer } = administratorSlice;

export default reducer;