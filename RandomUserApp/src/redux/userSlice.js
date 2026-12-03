import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchUser = createAsyncThunk(
  'users/fetchUser',
  async () => {
    const response = await axios.get('https://randomuser.me/api/')
    return response.data.results[0]
  }
)
const initialState = {
  users: [],
  savedUsers: [],
  loading: false,
  error: null
}
const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    saveUser: (state, action) => {
   const exists = state.savedUsers.find(
        user => user.login.uuid === action.payload.login.id
      )
         if (!exists) {
        state.savedUsers.push(action.payload)
      }

    },
   removeUser: (state, action) => {
  state.savedUsers.splice(action.payload, 1)
   },
    clearUsers: (state) => {
      state.users = []

    }
  },

  extraReducers: (builder) => {
  builder.addCase(fetchUser.pending, (state) => {
  state.loading = true
   state.error = null
    })
   builder.addCase(fetchUser.fulfilled, (state, action) => {
   state.loading = false
      state.users.push(action.payload)
    })
      builder.addCase(fetchUser.rejected, (state) => {
      state.loading = false
      state.error = 'Failed to fetch user'
    })

  }

})

export const { saveUser, removeUser, clearUsers } = userSlice.actions
export default userSlice.reducer