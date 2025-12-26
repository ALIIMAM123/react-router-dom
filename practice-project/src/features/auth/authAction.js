
    import { createAsyncThunk } from "@reduxjs/toolkit";
    import {ENDPOINT} from "../../api/apiPaths";
    import { apiRequest } from "../../api/apiClient";


    export const loginUser = createAsyncThunk("auth/loginUser",async(payload ,{rejectWithValue}) => {
        try{
        const data = await apiRequest("POST",ENDPOINT.LOGIN,payload);
        console.log(data ,'checking data')    // {token:wmeqmmvv......... }
        return data
        }catch(error){
        return rejectWithValue(error.message);
        }
    })
