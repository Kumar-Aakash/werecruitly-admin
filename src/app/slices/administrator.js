import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setMessage } from "./message";
import { setProgress } from "./loader";

import AdministratorService from "../services/administrator.service";
import { version } from "react";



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

export const getApplicants = createAsyncThunk(
    "auth/getApplicants",
    async ({ term, page, pageSize }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.getApplicants(term, page, pageSize);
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

export const getRecruiters = createAsyncThunk(
    "auth/getRecruiters",
    async ({ term, page, pageSize }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.getRecruiters(term, page, pageSize);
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

export const getUser = createAsyncThunk(
    "auth/getUser",
    async ({ id }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.getUser(id);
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

export const getContactUsMessages = createAsyncThunk(
    "auth/getContactUsMessages",
    async ({ term, page, pageSize }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.getContactUsMessages(term, page, pageSize);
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

export const changePassword = createAsyncThunk(
    "auth/changePassword",
    async ({ oldPassword, newPassword }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.changePassword(oldPassword, newPassword);
            thunkAPI.dispatch(setProgress(100));
            thunkAPI.dispatch(setMessage({ message: response.data.response_message, type: 'success' }));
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
    summary: {},
    applicants: {},
    recruiters: {},
    userDetails: {},
    contactUsMessage: {}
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
            .addCase(getApplicants.rejected, (state, action) => {

            })
            .addCase(getApplicants.fulfilled, (state, action) => {
                state.applicants = action.payload;
            })
            .addCase(getRecruiters.rejected, (state, action) => {

            })
            .addCase(getRecruiters.fulfilled, (state, action) => {
                state.recruiters = action.payload;
            })
            .addCase(getUser.rejected, (state, action) => {

            })
            .addCase(getUser.fulfilled, (state, action) => {
                state.userDetails = action.payload;
            })
            .addCase(getContactUsMessages.rejected, (state, action) => {

            })
            .addCase(getContactUsMessages.fulfilled, (state, action) => {
                state.contactUsMessage = action.payload;
            })
            .addCase(changePassword.rejected, (state, action) => {

            })
            .addCase(changePassword.fulfilled, (state, action) => {

            })

    }
});


const { reducer } = administratorSlice;

export default reducer;