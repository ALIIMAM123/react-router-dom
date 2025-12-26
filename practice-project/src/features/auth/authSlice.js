// src/features/auth/authSlice.js
// import { createSlice } from "@reduxjs/toolkit";
// import { loginUser } from "./authActions";

// const authSlice = createSlice({
//   name: "auth",
//   initialState: { user: null, token: null, loading: false, error: null },
//   reducers: {
//     logout: (state) => {
//       state.user = null;
//       state.token = null;
//       localStorage.removeItem("token");
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(loginUser.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload.user;
//         state.token = action.payload.token;
//         localStorage.setItem("token", action.payload.token);
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { logout } = authSlice.actions;
// export default authSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import { loginUser } from "./authAction";

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, token: null, loading: false, error: null },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("jobToken");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
    
       .addCase(loginUser.fulfilled, (state, action) => {
        console.log(action ,'ACTION')
          state.loading = false;
          state.token = action.payload.token;
          
          // console.log("Reducer - Fulfilled payload:", action.payload); // Debug log
          // console.log("Reducer - Current state:", state); // Debug log
          // state.loading = false;
          // state.token = action.payload.token;
          // state.user = { username: "mor_2314" }; // or any static/dynamic placeholder
          localStorage.setItem("jobToken", action.payload.token);
          // console.log("Reducer - Updated state:", state); // Debug log
        })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
