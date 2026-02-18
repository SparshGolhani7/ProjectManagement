import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../../services/authService";

// const initialState = {
//   user: null,
//   isAuthenticated: false,
//   isLoading: false,
//   isError: false,
//   isSuccess: false,
//   message: "",
// };

// Register User
export const register = createAsyncThunk(
  "auth/register",
  async (user, thunkAPI) => {
    try {
      return await authService.register(user);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// Login User
// export const login = createAsyncThunk(
//     "auth/login",
//     async (user, thunkAPI) => {
//         try {
//             return await authService.login(user);
//         } catch (error) {
//             const message =
//                 (error.response &&
//                     error.response.data &&
//                     error.response.data.message) ||
//                 error.message ||
//                 error.toString();
//             return thunkAPI.rejectWithValue(message);
//         }
//     }
// );

// Login User

export const login = createAsyncThunk("auth/login", async (data, thunkAPI) => {
    console.log("Login data in authSlice:", data);
  try {
    return await authService.login(data);
  } catch (error) {
    const message =
      (error?.response &&
        error?.response?.data &&
        error?.response?.data?.message) ||
      error?.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

// Logout User
export const logout = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
  try {
    return await authService.logout();
  } catch (error) {
    const message =
      (error.response && error.response.data && error.response.data.message) ||
      error.message ||
      error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

// Get Current User
export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, thunkAPI) => {
    try {
      return await authService.getCurrentUser();
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// Verify Email
export const verifyEmail = createAsyncThunk(
  "auth/verifyEmail",
  async (token, thunkAPI) => {
    try {
      return await authService.verifyEmail(token);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// Resend Email Verification
export const resendEmailVerification = createAsyncThunk(
  "auth/resendEmailVerification",
  async (_, thunkAPI) => {
    try {
      return await authService.resendEmailVerification();
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// Forgot Password
export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (email, thunkAPI) => {
    try {
      return await authService.forgotPassword(email);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// Reset Password
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ token, newPassword }, thunkAPI) => {
    try {
      return await authService.resetPassword(token, newPassword);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// Change Password
export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (passwords, thunkAPI) => {
    try {
      return await authService.changePassword(passwords);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      return thunkAPI.rejectWithValue(message);
    }
  },
);

// export const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     reset: (state) => {
//       state.isLoading = false;
//       state.isSuccess = false;
//       state.isError = false;
//       state.message = "";
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(register.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(register.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.isSuccess = true;
//         state.user = action.payload.data.user;
//         state.isAuthenticated = true;
//       })
//       .addCase(register.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.message = action.payload;
//         state.user = null;
//         state.isAuthenticated = false;
//       })
//       .addCase(login.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(login.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.isSuccess = true;
//         state.user = action.payload.data.user;
//         state.isAuthenticated = true;
//       })
//       .addCase(login.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.message = action.payload;
//         state.user = null;
//         state.isAuthenticated = false;
//       })
//       .addCase(logout.fulfilled, (state) => {
//         state.user = null;
//         state.isAuthenticated = false;
//       })
//       .addCase(getCurrentUser.pending, (state) => {
//         state.isLoading = true;
//       })
//       .addCase(getCurrentUser.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.isSuccess = true;
//         state.user = action.payload.data;
//         state.isAuthenticated = true;
//       })
//       .addCase(getCurrentUser.rejected, (state, action) => {
//         state.isLoading = false;
//         state.isError = true;
//         state.message = action.payload;
//         state.user = null;
//         state.isAuthenticated = false;
//       });
//   },
// });

// export const { reset } = authSlice.actions;
// export default authSlice.reducer;

const inititialData = {
    isLoading:false,
    isError: false,
    isSuccess:false,
    message:"",
    user:null,
    isAuthenticated:false, 
    isLoginSuccess:false,
    isRegisterSuccess:false,
    isEmailVerified:false,
    isEmailVerificationSuccess:false,
    isPasswordResetSuccess:false,
    isPasswordChangeSuccess:false
}

export const authSlice = createSlice({
     name:"auth",
     initialState:inititialData,
     reducers:{
        reset:(state) => {
            state.isLoading=false;
            state.isError = false;
            state.isSuccess=false;
            state.message="";
            state.user = null;
            state.isAuthenticated=false;
            state.isLoginSuccess = false;
            state.isRegisterSuccess=false;
            state.isEmailVerified=false;
            state.isEmailVerificationSuccess=false;
            state.isPasswordResetSuccess=false;
            state.isPasswordChangeSuccess=false;
        },
        clearMessage:(state) => {
            state.message="";
            state.isError = false;
            state.isSuccess=false;
        }
     },
     extraReducers:(builder) => {
         builder
        .addCase(register.pending, (state) => {
            state.isLoading = true;
            state.isRegisterSuccess=false
            
        })
        .addCase(register.fulfilled, (state, action) => {
            console.log("Register fulfilled action payload:", action.payload);
            state.isLoading = false;
            state.isSuccess = true;
            state.message = action.payload.message;
            state.isRegisterSuccess=true
        })
        .addCase(register.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload.message;
            state.user = null;
            state.isRegisterSuccess=false
        })
         .addCase(login.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
            state.message="";
            state.isAuthenticated=false;
            state.isLoginSuccess=false

         })
         .addCase(login.fulfilled,(state,action) => {
            state.isLoading = false;
            state.user = action.payload.data.user;
            state.isSuccess=true;
            state.isAuthenticated=true;
            state.isLoginSuccess=true
         })
         .addCase(login.rejected,(state,action) => {
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
            state.isSuccess=false
            state.user=null;
            state.isAuthenticated=false;
            state.isLoginSuccess=false
         })
       .addCase(logout.fulfilled, (state) => {
          state.user = null;
          state.isAuthenticated = false;
      })
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload.data;
        state.isAuthenticated = true;
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.user = null;
        state.isAuthenticated = false;
      })
      // Verify Email
      .addCase(verifyEmail.pending, (state) => {
        state.isLoading = true;
        state.isEmailVerificationSuccess = false;
      })
      .addCase(verifyEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isEmailVerified = true;
        state.isEmailVerificationSuccess = true;
        state.message = action.payload.message;
      })
      .addCase(verifyEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.isEmailVerificationSuccess = false;
      })
      // Resend Email Verification
      .addCase(resendEmailVerification.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(resendEmailVerification.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.message = action.payload.message || "Verification email sent successfully";
      })
      .addCase(resendEmailVerification.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.message = action.payload.message;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Reset Password
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
        state.isPasswordResetSuccess = false;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isPasswordResetSuccess = true;
        state.message = action.payload.message;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.isPasswordResetSuccess = false;
      })
      // Change Password
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
        state.isPasswordChangeSuccess = false;
      })
      .addCase(changePassword.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.isPasswordChangeSuccess = true;
        state.message = action.payload.message;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.isPasswordChangeSuccess = false;
      });

     }

})

export const {reset, clearMessage} = authSlice.actions;
export default authSlice.reducer;