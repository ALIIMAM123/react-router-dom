    import { createAsyncThunk } from "@reduxjs/toolkit";
    import { ENDPOINT } from "../../api/apiPaths";
    import { apiRequest } from "../../api/apiClient";

    export const getAllProducts = createAsyncThunk("product/getAllProducts", async(payload , {rejectWithValue}) => {
          try{
            console.log('called')
           const data = await apiRequest('GET',ENDPOINT.PRODUCTS,payload);
           console.log(data ,'productData')
           return data
           
           }catch(error){
              return rejectWithValue(error.message)
          }
    }) 
