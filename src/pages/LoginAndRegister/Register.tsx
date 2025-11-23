import { useState } from "react";
import { useNavigate } from "react-router";

export interface FormType {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
export default function Register() {
  const [form, setForm] = useState<FormType>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState<string>();
  const [registeredUser, setRegisteredUser] = useState<FormType[]>(() => {
    return JSON.parse(localStorage.getItem("registeredUser") || "[]");
  });
  const navigate = useNavigate();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("Maydonlarni to'ldiring!");
      return;
    }
    const userExsit = registeredUser.some((u) => u.email === form.email);
    if (userExsit) {
      setError("Bu email mavjud");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Parrolar mos emas");
      return;
    }
    const updatedUsers = [...registeredUser, form];
    localStorage.setItem("registeredUser", JSON.stringify(updatedUsers));
    setRegisteredUser(updatedUsers);
    setError("");
    alert("Ro'yhatdan muvafaqiyatli o'tildi");
    setForm({ name: "", email: "", password: "", confirmPassword: "" });
    navigate("/login");
  };

  return (
    <>
      <div className="min-h-screen select-none bg-gray-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Sign Up
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-100 text-red-700 p-2 rounded text-center">
                {error}
              </div>
            )}

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full px-4 py-2 border rounded-lg"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg"
            />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg"
            />
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full px-4 py-2 border rounded-lg"
            />

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              Sign Up
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Do you have an account?{" "}
            <a
              href="/login"
              className="text-indigo-600 hover:text-indigo-500 font-medium"
            >
              Sign In
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
