import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Library, AlertTriangle } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    try {
      login({ email, password });
      toast.success("Đăng nhập thành công!");
      nav("/dashboard");
    } catch (e2) {
      const errorMessage = e2 instanceof Error ? e2.message : "Đăng nhập thất bại";
      setErr(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Library className="w-10 h-10 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-900">Library Manager</h1>
          </div>
          <p className="text-gray-600">Chào mừng trở lại!</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Đăng nhập</h2>
          <p className="text-sm text-gray-500 mb-6">Nhập thông tin để tiếp tục</p>

          {err && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>{err}</span>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
          <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
                placeholder="your@email.com"
              required
            />
          </div>
          <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mật khẩu</label>
            <input
                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
                placeholder="••••••••"
              required
            />
          </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Đăng nhập
            </button>
        </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Chưa có tài khoản?{" "}
              <Link className="text-indigo-600 font-semibold hover:text-indigo-700 underline" to="/register">
                Đăng ký ngay
              </Link>
        </p>
          </div>
        </div>
      </div>
    </div>
  );
}
