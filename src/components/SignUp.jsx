import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { Eye, EyeOff, UserPlus } from "lucide-react";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Theme variables
  const bgPage = "var(--background)";
  const bgCard = "var(--card-background)";
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";
  const gradientPrimary = "linear-gradient(90deg, var(--primary-red), #FF7F50)";

  const handleSignup = async () => {
    try {
      setError("");
      setLoading(true);

      const res = await axios.post(
        `${BASE_URL}/signup`,
        { firstName, lastName, emailId, password },
        { withCredentials: true }
      );

      dispatch(addUser(res.data.data));
      navigate("/profile");
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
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
            <UserPlus size={26} /> Sign Up
          </h1>
          <p className="text-sm mt-2" style={{ color: muted }}>
            Join us today! Fill in your details below.
          </p>
        </div>

        {/* First Name */}
        <div className="form-control mb-3">
          <label className="label">
            <span className="label-text" style={{ color: muted }}>
              First Name
            </span>
          </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Enter your first name"
            className="input input-bordered w-full"
            style={{
              backgroundColor: bgPage,
              borderColor: muted,
              color: textColor,
              placeholderColor: muted,
            }}
          />
        </div>

        {/* Last Name */}
        <div className="form-control mb-3">
          <label className="label">
            <span className="label-text" style={{ color: muted }}>
              Last Name
            </span>
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Enter your last name"
            className="input input-bordered w-full"
            style={{
              backgroundColor: bgPage,
              borderColor: muted,
              color: textColor,
              placeholderColor: muted,
            }}
          />
        </div>

        {/* Email */}
        <div className="form-control mb-3">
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

        {/* Password */}
        <div className="form-control mb-3">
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

        {/* Signup Button */}
        <button
          onClick={handleSignup}
          disabled={loading}
          className="btn w-full mt-6 border-none hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: gradientPrimary, color: textColor }}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm mt-6" style={{ color: muted }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer transition-colors"
            style={{ color: primary }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
