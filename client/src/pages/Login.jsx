import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";

export default function Login() {
  const [emailOrUsername, setEou] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const { token } = await api.login({ emailOrUsername, password });
      localStorage.setItem("token", token);
      navigate("/");
    } catch (e) {
      console.error("Login failed:", e);
      setErr(e.message || "Login failed");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 mt-10">
      <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>
      {err && <p className="text-red-600 mb-2 text-center">{err}</p>}
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <input
          className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Email or Username"
          value={emailOrUsername}
          onChange={(e) => setEou(e.target.value)}
          required
        />
        <input
          className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="cursor-pointer px-4 py-2 rounded bg-sky-600 text-white hover:bg-sky-700 transition"
        >
          Sign In
        </button>
      </form>
      <p className="text-md mt-4 text-center">
        No account?{" "}
        <Link className="text-blue-600 hover:underline" to="/register">
          Register
        </Link>
      </p>
    </div>
  );
}
