import { useForm } from 'react-hook-form'
import { useEffect, useMemo, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { deleteNote, fetchNotes, writeNote } from "../state/notesActions.jsx"
import { toast } from 'react-toastify'

const useNotesHook = () => {
    const dispatch = useDispatch()

    // data from the redux store
    const { notes, isLoading, newNote } = useSelector((state) => state.notes)

    const [search, setSearch] = useState('')

    useEffect(() => {
        dispatch(fetchNotes())
    }, [dispatch, newNote])

    // notes that match the search box
    const filteredNotes = useMemo(() => {
        const query = search.trim().toLowerCase()
        if (!query) return notes
        return notes.filter(
            (n) => n.title.toLowerCase().includes(query) || n.note.toLowerCase().includes(query)
        )
    }, [notes, search]);

    const addNote = async function (credentials) {
        try {
            dispatch(writeNote(credentials))
        } catch (error) {

        }
    }

    // add note form functions
    const { register, handleSubmit, watch, formState: { errors }, reset} = useForm({
        defaultValues: {
            title: '',
            note: '',
        },
    })

    // TODO: add submit logic
    const onAddNoteSubmit = async (credentials) => {

        try {
            await dispatch(writeNote(credentials)).unwrap()
            toast.success("Note added");
            reset()
        } catch (error) {
            return error.message;
        }

    }

    // note card actions
    // TODO: add edit logic
    const onEditNote = (note) => { 
        console.log(note)
    }

    // TODO: add delete logic
    const onDeleteNote = async (id) => { 
        try {
            await dispatch(deleteNote(id)).unwrap();
        } catch (error) {
            return error.message;
        }
    }

    return {
        notes,
        filteredNotes,
        isLoading,
        search, setSearch,
        register,
        handleSubmit,
        onAddNoteSubmit,
        errors,
        onEditNote,
        onDeleteNote,

    }
}

export default useNotesHook;
