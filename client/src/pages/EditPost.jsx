import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

export default function EditPost() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function loadPost() {
      try {
        const response = await api.getPost(id); // should return { post: { ... } }
        setTitle(response.post.title);
        setContent(response.post.content);
      } catch (e) {
        console.error("Failed to load post:", e);
        setErr(e.message || "Failed to load post");
      }
    }
    loadPost();
  }, [id]);

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const response = await api.updatePost(id, { title, content }); // returns { post: { ... } }
      navigate(`/posts/${response.post._id}`);
    } catch (e) {
      console.error("Failed to update post:", e);
      setErr(e.message || "Something went wrong");
    }
  }

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6 mt-6">
      <h1 className="text-2xl font-bold mb-4">Edit Post</h1>
      {err && <p className="text-red-600 mb-2">{err}</p>}
      <form onSubmit={onSubmit} className="space-y-4">
        <input
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full border border-gray-300 rounded px-3 py-2 min-h-[200px] focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Write your content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
