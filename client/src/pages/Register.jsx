import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";

export default function Register() {
  const [username, setU] = useState("");
  const [email, setE] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await api.register({ username, email, password });
      // After successful register, go to login
      navigate("/login");
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h1 className="text-2xl text-center font-bold mb-4">Register</h1>
      {err && <p className="text-red-600 mb-2">{err}</p>}
      <form onSubmit={onSubmit} className="flex flex-col gap-2">
        <input className="border p-2 rounded-2xl" placeholder="Username" value={username} onChange={(e)=>setU(e.target.value)} />
        <input className="border p-2 rounded-2xl" type="email" placeholder="Email" value={email} onChange={(e)=>setE(e.target.value)} />
        <input className="border p-2 rounded-2xl" type="password" placeholder="Password" value={password} onChange={(e)=>setP(e.target.value)} />
        <button className="cursor-pointer p-2 rounded-2xl bg-sky-600 text-white">Create Account</button>
      </form>
      <p className="text-md m-3">Already have an account? <Link className="text-blue-600" to="/login">Login</Link></p>
    </div>
  );
}