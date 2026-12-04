import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { ArrowLeft, Plus, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create note");
      }

      toast.success("Note created successfully!");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-3xl mx-auto px-4 py-10">

        <Link to="/" className="btn btn-ghost mb-6">
          <ArrowLeft size={18} />
          Back to Notes
        </Link>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body p-6 md:p-8">

            <h1 className="text-3xl font-bold mb-2">
              Create New Note
            </h1>

            <p className="text-base-content/60 mb-6">
              Capture your thoughts and ideas.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    Note Title
                  </span>
                </label>

                <input
                  type="text"
                  placeholder="Enter note title..."
                  className="input input-bordered w-full"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    Note Content
                  </span>
                </label>

                <textarea
                  placeholder="Write your thoughts here..."
                  className="textarea textarea-bordered w-full min-h-60 resize-none"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />

                <label className="label">
                  <span className="label-text-alt text-base-content/50">
                    Write as much as you want.
                  </span>
                  <span className="label-text-alt text-base-content/50">
                    {content.length} characters
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Link to="/" className="btn btn-ghost">
                  Cancel
                </Link>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      Create Note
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

export default CreatePage;