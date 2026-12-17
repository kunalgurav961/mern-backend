import { createSlice } from "@reduxjs/toolkit";
import { fetchNotes } from "./notesActions.jsx";
import { toast } from "react-toastify";

const notesReducer = createSlice({
    name: 'notes',
    initialState: {
        notes: [],
        isLoading: false,
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(fetchNotes.pending, (state) => {
            state.isLoading = true;
            toast.dismiss("Pending state")
        }).addCase(fetchNotes.rejected, (state, action) => {
            state.isLoading = false;
            state.errors = action.payload;
            toast.error("can't fetch")
        }).addCase(fetchNotes.fulfilled, (state, action) => {
            state.notes = action.payload;
            state.isLoading = false;
            toast.success("notes fetched successfully")
        })
    }
})

export default notesReducer.reducer;
export const { } = notesReducer.actions;
