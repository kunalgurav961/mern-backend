import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../config/api.jsx";

export const fetchNotes = createAsyncThunk(
    'notes/fetch',
    async (_, thunkApi) => {
        try {
            const res = await api.get('/notes');
            return res?.data?.data; // the notes array
        } catch (error) {
            return thunkApi.rejectWithValue(error.message)
        }
    }
)
