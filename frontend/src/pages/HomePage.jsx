import axios from "axios"
import toast from 'react-hot-toast'
import api from "../lib/axios.js";
import React, { useState, useEffect } from 'react'
import NavBar from '../components/NavBar.jsx'
import RateLimitedUI from '../components/RateLimitedUI.jsx';
import NoteCard from "../components/NoteCard.jsx";
import NotesNotFound from "../components/NotesNotFound.jsx";

const HomePage = () => {
    const [isRateLimited, setRateLimited] = useState(true);
    const [notes, setNotes] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await api.get("/notes")
                console.log(res.data)
                setNotes(res.data)
                setRateLimited(false)
            } catch (error) {
                console.log("Error fetching notes", error)
                if(error.response?.status === 429)
                    setRateLimited(true)
                else{
                    toast.error("Failed to load function!")
                }
            }
            finally{
                setLoading(false)
            }
        }

        fetchNotes()
    }, [])
  return (
    <div>
      <NavBar />


      {isRateLimited && <RateLimitedUI />}

      <div className="max-w-7xl, mx-auto p-4 mt-6">
        {loading && <div className="text-center text-primary py-10">Loading notes....</div>}

        {notes.length === 0 && !isRateLimited && <NotesNotFound />}

        {notes.length > 0 && !isRateLimited &&(
            <div className="grid grid-cols-1 md:grid-cols-3 lg:gird-cols-4 gap-6 mx-32">
                {notes.map(note => {
                    return (
                        <NoteCard key = {note._id} note={note}/>
                    )
                })}
            </div>
        )}
      </div>
    </div>
  )
}

export default HomePage
