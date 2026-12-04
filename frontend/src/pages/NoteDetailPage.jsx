
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ArrowLeft, Trash2, Save, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const NoteDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Fetch single note
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/notes/${id}`);

        if (!res.ok) {
          throw new Error("Note not found");
        }

        const data = await res.json();

        setNote(data);
        setTitle(data.title);
        setContent(data.content);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  // Update note
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setSaving(true);

    try {
      const res = await fetch(`http://localhost:5000/api/notes/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update note");
      }

      setNote(data);
      toast.success("Note updated successfully!");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete note
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    setDeleting(true);

    try {
      const res = await fetch(`http://localhost:5000/api/notes/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to delete note");
      }

      toast.success("Note deleted successfully!");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loader2 className="animate-spin size-8" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center gap-4">
        <h2 className="text-2xl font-bold">Note not found</h2>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-3xl mx-auto px-4 py-10">

        <div className="flex justify-between items-center mb-6">
          <Link to="/" className="btn btn-ghost">
            <ArrowLeft size={18} />
            Back to Notes
          </Link>

          <button
            onClick={handleDelete}
            className="btn btn-error btn-outline"
            disabled={deleting}
          >
            {deleting ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Trash2 size={18} />
            )}
            Delete
          </button>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body p-6 md:p-8">

            <h1 className="text-2xl font-bold mb-6">
              Edit Note
            </h1>

            <form onSubmit={handleUpdate} className="space-y-5">

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    Title
                  </span>
                </label>

                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    Content
                  </span>
                </label>

                <textarea
                  className="textarea textarea-bordered w-full min-h-72 resize-none"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />

                <label className="label">
                  <span className="label-text-alt">
                    {content.length} characters
                  </span>
                </label>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving || deleting}
                >
                  {saving ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NoteDetailPage;