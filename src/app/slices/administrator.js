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

export const getUserList = createAsyncThunk(
    "auth/user-list",
    async ({ role, term, page, pageSize }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.getUserList(role, term, page, pageSize);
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

export const getSupportSessions = createAsyncThunk(
    "auth/getSupportSessions",
    async (_, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.getSupportSessions();
            thunkAPI.dispatch(setProgress(100));
            return (response && response.data && response.data.response_body) || response.data;
        } catch (error) {
            const message = (error.response && error.response.data && error.response.data.response_message) || error.message || error.toString();
            thunkAPI.dispatch(setProgress(100));
            thunkAPI.dispatch(setMessage({ message: message, type: 'error' }));
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const getSupportSessionMessages = createAsyncThunk(
    "auth/getSupportSessionMessages",
    async ({ sessionId }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.getSupportSessionMessages(sessionId);
            thunkAPI.dispatch(setProgress(100));
            return (response && response.data && response.data.response_body) || response.data;
        } catch (error) {
            const message = (error.response && error.response.data && error.response.data.response_message) || error.message || error.toString();
            thunkAPI.dispatch(setProgress(100));
            thunkAPI.dispatch(setMessage({ message: message, type: 'error' }));
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const createSupport = createAsyncThunk(
    "auth/createSupport",
    async ({ supportData }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.createSupport(supportData);
            thunkAPI.dispatch(setProgress(100));
            thunkAPI.dispatch(setMessage({ message: "Support user created successfully", type: 'success' }));
            return (response && response.data && response.data.response_body);
        } catch (error) {
            const message = (error.response && error.response.data && error.response.data.response_message) || error.message || error.toString();
            thunkAPI.dispatch(setProgress(100));
            thunkAPI.dispatch(setMessage({ message: message, type: 'error' }));
            return thunkAPI.rejectWithValue(message);
        }
    }
);

export const validateUsername = createAsyncThunk(
    "auth/validateUsername",
    async ({ username }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.validateUsername(username);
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

export const validateEmail = createAsyncThunk(
    "auth/validateEmail",
    async ({ email }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.validateEmail(email);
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
export const validatePhone = createAsyncThunk(
    "auth/validatePhone",
    async ({ phone }, thunkAPI) => {
        try {
            thunkAPI.dispatch(setProgress(50));
            const response = await AdministratorService.validatePhone(phone);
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
    summary: {},
    users: {},
    userDetails: {},
    contactUsMessage: {},
    supportCreated: false,
    supportSessions: {},
    sessionMessages: {}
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
            .addCase(getUserList.rejected, (state, action) => {

            })
            .addCase(getUserList.fulfilled, (state, action) => {
                state.users = action.payload;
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
            .addCase(createSupport.rejected, (state, action) => {
                state.supportCreated = false;
            })
            .addCase(createSupport.fulfilled, (state, action) => {
                state.supportCreated = true;
            })
            .addCase(getSupportSessions.rejected, (state, action) => {

            })
            .addCase(getSupportSessions.fulfilled, (state, action) => {
                state.supportSessions = action.payload;
            })
            .addCase(getSupportSessionMessages.rejected, (state, action) => {

            })
            .addCase(getSupportSessionMessages.fulfilled, (state, action) => {
                state.sessionMessages = action.payload;
            })
    }
});


const { reducer } = administratorSlice;

export default reducer;