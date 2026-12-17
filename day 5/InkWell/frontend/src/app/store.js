import { configureStore } from '@reduxjs/toolkit'
import notesReducer from '../feature/Main/state/notesReducer.jsx'

const store = configureStore({
    reducer: {
        notes: notesReducer
    }
})

export default store