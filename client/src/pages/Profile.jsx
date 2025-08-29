import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        const meRes = await api.me();
        setUser(meRes.user);
      } catch {
        setUser(null);
      }

      try {
        const postsRes = await api.myPosts();
        setPosts(postsRes.posts || []);
      } catch {
        setPosts([]);
      }
    }
    loadData();
  }, []);

  if (!user) return <p className="text-center mt-6">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto space-y-6 mt-6">
      <div className="bg-white shadow-md rounded-lg p-4">
        <h1 className="text-2xl font-bold">{user.username}</h1>
        <p className="text-gray-600">{user.email}</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Your Posts</h2>
        {posts.length === 0 ? (
          <p>You haven't written anything yet.</p>
        ) : (
          <ul className="grid gap-3">
            {posts.map((p) => (
              <li key={p._id} className="bg-white shadow rounded p-3 hover:shadow-md transition">
                <Link to={`/posts/${p._id}`} className="block font-medium text-blue-600 hover:underline">
                  {p.title}
                </Link>
                <div className="text-xs text-gray-500">
                  {p.createdAt ? new Date(p.createdAt).toLocaleString() : ""}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
