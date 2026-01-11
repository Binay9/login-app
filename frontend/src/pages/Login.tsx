import { useState } from "react";
import axios from "axios";

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/auth/login", form);
    localStorage.setItem("token", res.data.token);
    alert("Login successful");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl bg-white p-6 shadow-md"
      >
        <h2 className="mb-6 text-center text-2xl font-bold">Login</h2>

        <input
          className="mb-4 w-full rounded border p-2"
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          className="mb-4 w-full rounded border p-2"
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="w-full rounded bg-green-600 p-2 text-white hover:bg-green-700">
          Login
        </button>
      </form>
    </div>
  );
}
