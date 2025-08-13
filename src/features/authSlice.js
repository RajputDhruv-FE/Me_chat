import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { auth } from "../firebase";
import{ addUser } from "../utils/user";

// Thunks
export const loginGoogle = createAsyncThunk("auth/google", async () => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
    // Add user to Firestore
    await addUser(result.user); 
  
//   return result.user;
return {
    uid: result.user.uid,
    displayName: result.user.displayName,
    email: result.user.email,
    photoURL: result.user.photoURL
  };

});

export const registerEmail = createAsyncThunk(
  "auth/registerEmail",
  async ({ email, password }) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    // Add user to Firestore
    await addUser(result.user);
    return result.user;
  }
);

export const loginEmail = createAsyncThunk(
  "auth/loginEmail",
  async ({ email, password }) => {
    const result = await signInWithEmailAndPassword(auth, email, password);

    return result.user;
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  await signOut(auth);
});

// export const listenToAuth = createAsyncThunk("auth/listen", (_, { dispatch }) => {
//   onAuthStateChanged(auth, (user) => {
//     console.log(user)
//     dispatch(setUser({
//         uid: user?.uid || null,
//         email: user?.email || null,
//         displayName: user?.displayName || null,
//         photoURL: user?.photoURL || null
//     }));
//   });
// });
export const listenToAuth = createAsyncThunk(
  "auth/listen",
  async (_, { dispatch }) => {
    return new Promise((resolve) => {
      onAuthStateChanged(auth, (user) => {
        if (user) {
          dispatch(setUser({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL
          }));
        } else {
          dispatch(setUser(null));
        }
        resolve(); // signal that Firebase has responded
      });
    });
  }
);
const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, status: "idle", error: null },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginGoogle.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(registerEmail.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(loginEmail.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;
