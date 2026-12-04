
import { NotebookPen } from "lucide-react";
import { Link } from "react-router";

const NotesNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4">

      <div className="bg-green-500/10 p-5 rounded-full mb-5">
        <NotebookPen size={48} className="text-green-500" />
      </div>

      <h2 className="text-2xl font-bold text-white mb-3">
        No Notes Found
      </h2>

      <p className="text-gray-400 max-w-sm mb-6">
        You haven't created any notes yet. Start organizing your thoughts
        by creating your first note!
      </p>

      <Link
        to="/create"
        className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
      >
        Create Your First Note
      </Link>

    </div>
  );
};

export default NotesNotFound;
