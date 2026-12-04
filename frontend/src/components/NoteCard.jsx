
import toast from "react-hot-toast";
import axios from "axios";

import { Link } from "react-router";
import { Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../lib/utils.js";
import api from "../lib/axios.js";

const NoteCard = ({ note }) => {

  const handleDelete = async (e) => {
    e.preventDefault();

    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try {
      await api.delete(`/notes/${note._id}`);
      toast.success("Note deleted successfully");

      window.location.reload();

    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error(error.response?.data?.message || "Failed to delete note");
    }
  };

  return (
    <div className="bg-[#171717] border-t-4 border-green-500 rounded-lg p-5 shadow-md hover:shadow-xl transition-all duration-200">

      <Link to={`/note/${note._id}`} className="block">
        <h3 className="text-xl font-bold text-white mb-3">
          {note.title}
        </h3>

        <p className="text-gray-400 text-base line-clamp-2">
          {note.content}
        </p>
      </Link>

      <div className="flex justify-between items-center mt-8">
        <span className="text-gray-400 text-sm">
          {formatDate(new Date(note.createdAt))}
        </span>

        <div className="flex items-center gap-4">
          <Link
            to={`/note/${note._id}`}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Pencil size={19} />
          </Link>

          <button
            type="button"
            onClick={handleDelete}
            className="text-red-500 hover:text-red-400 transition-colors"
          >
            <Trash2 size={19} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default NoteCard;
