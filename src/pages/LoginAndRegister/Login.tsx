import { useState } from "react";
import { useNavigate } from "react-router";
interface LoginType {
  email: string;
  password: string;
}

export default function Login() {
  const [form, setForm] = useState<LoginType>({
    email: "",
    password: "",
  });
  const [error, setError] = useState<string>();

  const navigate = useNavigate();
  const registeredUser = JSON.parse(
    localStorage.getItem("registeredUser") || "[]"
  );
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  console.log(handleChange);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Maydonlarni to'ldiring");
      return;
    }
    const user = registeredUser.find((u: LoginType) => u.email === form.email);
    if (!user) {
      setError("Bu email royhatdan otmagan");
      return;
    }
    if (user.password !== form.password) {
      setError("Parol notogri");
      return;
    }
    localStorage.setItem("isLogged", JSON.stringify(true));

    alert("Tizimga muvfaqiyatli kridingiz");
    navigate("/");
    setForm({ email: "", password: "" });
  };

  return (
    <div className="min-h-screen select-none bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Sign In
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-100 text-red-700 p-2 rounded text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          Hisobingiz yo‘qmi?{" "}
          <a
            href="/register"
            className="text-indigo-600 hover:text-indigo-500 font-medium"
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}
