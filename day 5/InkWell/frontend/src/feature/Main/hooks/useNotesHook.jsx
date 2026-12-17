import { useEffect, useMemo, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchNotes } from "../state/notesActions.jsx"

const useNotesHook = () => {
    const dispatch = useDispatch()

    // data from the redux store
    const { notes, isLoading } = useSelector((state) => state.notes)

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
    }, [notes, search])

    return {
        notes,
        filteredNotes,
        isLoading,
        search, setSearch,
    }
}

export default useNotesHook;
