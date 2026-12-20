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


export const writeNote = createAsyncThunk(
    'notes/add-note',
    async function (credentials, thunkApi) {
        try {
            const res = await api.post('/add-note', credentials);
            console.log(res)
            return res.data.data;
        } catch (error) {
            return thunkApi.rejectWithValue(error.message);
        }
    }
)

export const deleteNote = createAsyncThunk(
    'notes/delete-note',
    async function (creds, thunkApi) {
        try {
            const res = await api.delete(`/delete/${creds}`);
            return res.data.data;
        } catch (error) {
            return thunkApi.rejectWithValue(error.message)
        }
    }
)

export const updateNote = createAsyncThunk(
    'update/note',
    async function (cred, thunkApi) {
        try {
            const res = await api.put(`/update/${cred._id}`, cred);
            console.log(res)
            return res.data.updatedNote;
        } catch (error) {
            return thunkApi.rejectWithValue(error.message)
        }
    }
)