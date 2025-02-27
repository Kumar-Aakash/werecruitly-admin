import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { setMessage } from "./message";
import { setProgress } from "./loader";

import AdministratorService from "../services/administrator.service";




const initialState = {

}


const administratorSlice = createSlice({
    name: 'administrator',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
       

    }
});


const { reducer } = administratorSlice;

export default reducer;