import { set, useForm } from 'react-hook-form'
import { useEffect, useMemo, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { deleteNote, fetchNotes, updateNote, writeNote } from "../state/notesActions.jsx"
import { toast } from 'react-toastify'

const useNotesHook = () => {
    const dispatch = useDispatch()
    const formRef = useRef({
        title: '',
        note: ''
    })

    // data from the redux store
    const { notes, isLoading } = useSelector((state) => state.notes)

    const [editingId, setEditingId] = useState(null)
    const isEditing = Boolean(editingId)

    const [search, setSearch] = useState('')

    useEffect(() => {
        dispatch(fetchNotes())
    }, [dispatch])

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
    // pencil click: only fill the form
    const onEditNote = (note) => {
        setEditingId(note._id)
        reset({ title: note.title, note: note.note })
    }

    // form submit: send the update
    const onUpdateNoteSubmit = async (credentials) => {
        try {
            await dispatch(updateNote({ ...credentials, _id: editingId })).unwrap()
            toast.success("Note updated successfully!")
            setEditingId(null)
            reset({ title: '', note: '' })
        } catch (error) {
            toast.error("Can't update note")
        }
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
        formRef,
        isEditing,
        onUpdateNoteSubmit,
        search,
        setSearch

    }
}

export default useNotesHook;
