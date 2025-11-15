import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { Eye, EyeOff, LogIn } from "lucide-react";

const Login = () => {
  const [emailId, setEmailId] = useState("faizkhan@gmail.com");
  const [password, setPassword] = useState("Khan@024");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Theme variables
  const bgPage = "var(--background)";
  const bgCard = "var(--card-background)";
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";
  const gradientPrimary = "linear-gradient(90deg, var(--primary-red), #FF7F50)";

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        `${BASE_URL}/login`,
        { emailId, password },
        { withCredentials: true }
      );
      dispatch(addUser(res.data));
      navigate("/");
    } catch (err) {
      setError(err?.response?.data || "Invalid email or password");
    }
  };

  return (
    <div
      className="py-10 flex items-center justify-center px-4"
      style={{ backgroundColor: bgPage }}
    >
      <div
        className="w-full max-w-sm rounded-2xl shadow-2xl border p-8"
        style={{ backgroundColor: bgCard, borderColor: muted }}
      >
        {/* Header */}
        <div className="text-center mb-6">
          <h1
            className="text-3xl font-bold flex items-center justify-center gap-2"
            style={{ color: primary }}
          >
            <LogIn size={26} /> Login
          </h1>
          <p className="text-sm mt-2" style={{ color: muted }}>
            Welcome back! Please enter your credentials.
          </p>
        </div>

        {/* Email Field */}
        <div className="form-control mb-4">
          <label className="label">
            <span className="label-text" style={{ color: muted }}>
              Email
            </span>
          </label>
          <input
            type="email"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            placeholder="you@example.com"
            className="input input-bordered w-full"
            style={{
              backgroundColor: bgPage,
              borderColor: muted,
              color: textColor,
              placeholderColor: muted,
            }}
          />
        </div>

        {/* Password Field */}
        <div className="form-control mb-2">
          <label className="label">
            <span className="label-text" style={{ color: muted }}>
              Password
            </span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input input-bordered w-full pr-10"
              style={{
                backgroundColor: bgPage,
                borderColor: muted,
                color: textColor,
                placeholderColor: muted,
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
              style={{ color: muted }}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-sm mt-2" style={{ color: primary }}>
            {error}
          </p>
        )}

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="btn w-full mt-6 border-none hover:opacity-90 transition-all"
          style={{ background: gradientPrimary, color: textColor }}
        >
          Login
        </button>

        {/* Footer */}
        <p className="text-center text-sm mt-6" style={{ color: muted }}>
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer transition-colors"
            style={{ color: primary }}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
