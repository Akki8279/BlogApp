// client/src/pages/Home.jsx
import { useEffect, useState } from "react";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const API = import.meta.env.VITE_API_URL;

  // Fetch posts
  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch(`${API}/posts`);
        const data = await res.json();
        setPosts(data.posts || []); // backend returns { posts: [...] }
      } catch (err) {
        console.error("Error fetching posts:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, [API]);

  // Delete post
  async function handleDelete(id) {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/posts/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (res.ok) {
        setPosts(posts.filter((post) => post._id !== id)); // update UI instantly
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (err) {
      console.error("Error deleting:", err);
    }
  }

  // Start editing a post
  function startEdit(post) {
    setEditingPost(post._id);
    setEditTitle(post.title);
    setEditContent(post.content);
  }

  // Cancel editing
  function cancelEdit() {
    setEditingPost(null);
    setEditTitle("");
    setEditContent("");
  }

  // Save edited post
  async function saveEdit(id) {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API}/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title: editTitle, content: editContent }),
      });

      const data = await res.json();
      if (res.ok) {
        setPosts(posts.map((p) => (p._id === id ? data.post : p)));
        cancelEdit(); // reset editing state
      } else {
        alert(data.message || "Update failed");
      }
    } catch (err) {
      console.error("Error updating:", err);
    }
  }

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>

      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map((post) => (
          <div
            key={post._id}
            className="border rounded-lg p-4 mb-4 shadow-sm"
          >
            {editingPost === post._id ? (
              <>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full border p-2 mb-2 rounded"
                />
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full border p-2 mb-2 rounded"
                  rows="4"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => saveEdit(post._id)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="bg-gray-400 text-white px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold">{post.title}</h2>
                <p className="text-gray-700 mb-2">{post.content}</p>
                <p className="text-sm text-gray-500">
                  By {post.author?.username || "Unknown"}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => startEdit(post)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}
