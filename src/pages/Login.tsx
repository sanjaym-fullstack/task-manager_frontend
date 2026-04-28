import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loginUser, registerUser } from "../store/slices/authSlice";

const Login = () => {
  const [tab, setTab] = useState<"login" | "register">("login");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector((s) => s.auth);

  const handleSubmit = async () => {
    if (tab === "login") {
      const res = await dispatch(
        loginUser({ email: form.email, password: form.password }),
      );
      if (res.meta.requestStatus === "fulfilled") navigate("/");
    } else {
      const res = await dispatch(registerUser(form));
      if (res.meta.requestStatus === "fulfilled") navigate("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-white px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo / Branding Area */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Welcome Back
          </h1>
          <p className="text-gray-500 mt-2">
            Please enter your details to continue
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-white p-8">
          {/* Custom Animated Tabs */}
          <div className="relative flex p-1.5 bg-gray-100/50 rounded-2xl mb-8">
            <div
              className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] bg-white rounded-xl shadow-sm transition-all duration-300 ease-out z-0 ${
                tab === "register" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <button
              onClick={() => setTab("login")}
              className={`relative z-10 flex-1 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                tab === "login"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setTab("register")}
              className={`relative z-10 flex-1 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                tab === "register"
                  ? "text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Register
            </button>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            {tab === "register" && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-600 ml-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-gray-50 border-0 ring-1 ring-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-600 ml-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="hello@example.com"
                className="w-full bg-gray-50 border-0 ring-1 ring-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-semibold text-gray-600">
                  Password
                </label>
                {tab === "login" && (
                  <button className="text-[10px] text-blue-600 hover:underline font-medium">
                    Forgot Password?
                  </button>
                )}
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-gray-50 border-0 ring-1 ring-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-500 text-xs p-3 rounded-xl border border-red-100 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                {error}
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-200 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : tab === "login" ? (
                "Sign In"
              ) : (
                "Create Account"
              )}
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
              Secure Authentication
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
