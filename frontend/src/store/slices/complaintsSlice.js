import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: []
}

const complaintsSlice = createSlice({
  name: 'complaints',
  initialState,
  reducers: {
    setComplaints(state, action) {
      state.items = action.payload
    },
    addComplaint(state, action) {
      state.items.unshift(action.payload)
    }
  }
})

export const { setComplaints, addComplaint } = complaintsSlice.actions
export default complaintsSlice.reducer
