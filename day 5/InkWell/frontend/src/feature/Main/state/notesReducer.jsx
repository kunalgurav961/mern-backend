import { createSlice } from "@reduxjs/toolkit";
import { deleteNote, fetchNotes, updateNote, writeNote } from "./notesActions.jsx";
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
        }).addCase(writeNote.pending, (state) => {
            state.isLoading = true;
        }).addCase(writeNote.rejected, (state) => {
            state.isLoading = false;
        }).addCase(writeNote.fulfilled, (state, action) => {
            state.isLoading = false;
            state.notes.push(action.payload);
        }).addCase(deleteNote.pending, (state) => {
            state.isLoading = true;
        }).addCase(deleteNote.rejected, (state) => {
            state.isLoading = false
            toast.error("rejected")
        }).addCase(deleteNote.fulfilled, (state, action) => {
            state.isLoading = false;
            state.notes = state.notes.filter((n) => n._id !== action.meta.arg)
                toast.success("Note has been deleted successfully!")
        }).addCase(updateNote.pending, (state) => { state.isLoading = true })
            .addCase(updateNote.rejected, (state) => { state.isLoading = false })
            .addCase(updateNote.fulfilled, (state, action) => {
                state.isLoading = false;
                state.notes = state.notes.map((n) =>
                    n._id === action.payload._id ? action.payload : n
                )

        })
    }
})

export default notesReducer.reducer;
export const { } = notesReducer.actions;
