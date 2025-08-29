import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [me, setMe] = useState(null);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        const postRes = await api.getPost(id);
        setPost(postRes.post);
      } catch (e) {
        setErr(e.message || "Failed to load post");
      }

      try {
        const meRes = await api.me();
        setMe(meRes.user);
      } catch {
        // ignore if not logged in
      }
    }
    loadData();
  }, [id]);

  async function onDelete() {
    if (!confirm("Delete this post?")) return;
    try {
      await api.deletePost(post._id);
      navigate("/");
    } catch (e) {
      alert(e.message || "Failed to delete post");
    }
  }

  if (err) return <p className="text-red-600 text-center mt-4">{err}</p>;
  if (!post) return <p className="text-center mt-4">Loading...</p>;

  const isOwner = me && post.author && me.id === post.author._id;

  return (
    <article className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6 mt-6">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="text-sm text-gray-500 mb-4">
        by {post.author?.username || "Unknown"} •{" "}
        {post.createdAt ? new Date(post.createdAt).toLocaleString() : ""}
      </div>
      <div className="prose max-w-none whitespace-pre-wrap mb-6">{post.content}</div>

      {isOwner && (
        <div className="flex gap-3">
          <Link
            to={`/edit/${post._id}`}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Edit
          </Link>
          <button
            onClick={onDelete}
            className="px-4 py-2 border border-red-600 text-red-600 rounded hover:bg-red-50 transition"
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}
