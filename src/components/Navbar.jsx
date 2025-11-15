"use client";
import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../utils/userSlice";
import { toggleTheme } from "../utils/themeSlice";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useState } from "react";



import {
  Bell,
  ChevronDown,
  ChevronUp,
  Handshake,
  LogOut,
  Moon,
  Sun,
  UserRoundPen,
  UsersRound,
} from "lucide-react";
import NotificationBell from "./Notification";
import { resetNotifications } from "../utils/notificationSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const mode = useSelector((store) => store.theme.mode);
  const user = useSelector((store) => store.user);
  const requests = useSelector((store) => store.requests);
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
 const [showNotifications, setShowNotifications] = useState(false);
const notifications = useSelector((store) => store.notifications);

 const handleLogout = async () => {
  try {
    await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });

    // 🔥 Clear notifications from Redux
    dispatch(resetNotifications());

    // 🔥 Remove user from Redux
    dispatch(removeUser());

    navigate("/login");
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300"
      style={{
        backgroundColor: "var(--background)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="px-4 md:px-8 py-3 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center group">
          <img
            className="w-40 h-auto transition-all group-hover:scale-110"
            src="/devTinder-logo.png"
            alt="devTinder Logo"
          />
        </Link>

        {/* Search bar (Desktop) */}
        {/* <div className="hidden md:flex flex-1 max-w-sm">
          <label
            className="input input-bordered flex items-center gap-2 w-full group focus-within:ring-2"
            style={{
              borderColor: "var(--border-color)",
              backgroundColor: "var(--card-background)",
              "--tw-ring-color": "var(--primary-red)",
            }}
          >
            <input
              type="text"
              placeholder="Search devs..."
              className="grow focus:outline-none text-sm"
              style={{
                backgroundColor: "transparent",
                color: "var(--text-color)",
              }}
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              style={{ stroke: "var(--primary-red)" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m21 21-4.35-4.35M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"
              />
            </svg>
          </label>
        </div> */}

        {/* Right Side Buttons */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-full transition-all active:scale-90 hover:bg-[var(--border-color)]"
          >
            {mode === "light" ? (
              <Sun
                className="w-5 h-5"
                style={{ color: "var(--primary-red)" }}
              />
            ) : (
              <Moon
                className="w-5 h-5"
                style={{ color: "var(--primary-orange)" }}
              />
            )}
          </button>

          {/* Notification Bell */}
         {/* Notification Bell */}
<NotificationBell/>

          {/* If Logged In */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-[var(--border-color)] transition-all"
                style={{ color: "var(--text-color)" }}
              >
                <div className="hidden sm:flex flex-col items-end">
                  <p className="text-sm font-semibold">
                    {user.firstName + " " + user.lastName}
                  </p>
                </div>

                <div
                  className="w-10 h-10 rounded-full ring-2 overflow-hidden"
                  style={{
                    "--tw-ring-color": "var(--primary-red)",
                  }}
                >
                  <img
                    src={user.photoUrl || "/placeholder.svg"}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                </div>

                {isDropdownOpen ? <ChevronUp /> : <ChevronDown />}
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-xl shadow-xl border animate-in fade-in zoom-in-95 origin-top-right"
                  style={{
                    backgroundColor: "var(--card-background)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-color)",
                  }}
                >
                  <div className="py-2">
                    <Link
                      to="/profile"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-[var(--border-color)]"
                    >
                      <UserRoundPen /> Profile
                    </Link>

                    <Link
                      to="/connections"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-[var(--border-color)]"
                    >
                      <UsersRound />
                      Connections
                    </Link>

                    <Link
                      to="/requests"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-2 hover:bg-[var(--border-color)]"
                    >
                      <Handshake />
                      Friend Requests
                      {(requests?.length ?? 0) > 0 && (
                        <span className="ml-auto px-2 py-0.5 text-xs font-semibold text-white bg-red-500 rounded-full">
                          {requests?.length ?? 0}
                        </span>
                      )}
                    </Link>
                  </div>

                  <div
                    className="border-t"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-red-500/20"
                      style={{ color: "var(--primary-red)" }}
                    >
                      <LogOut /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Login Button */
            <Link to="/login">
              <button
                className="px-6 py-2 rounded-lg font-semibold transition-all hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "var(--primary-red)",
                  color: "white",
                }}
              >
                Login
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
