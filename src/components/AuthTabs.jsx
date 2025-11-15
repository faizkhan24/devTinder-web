"use client"

import { useState } from "react"
import Login from "./Login"
import Signup from "./SignUp"

const AuthTabs = () => {
  const [activeTab, setActiveTab] = useState("login")

  // Theme variables
  const bgPage = "var(--background)"
  const bgCard = "var(--card-background)"
  const borderColor = "var(--muted-gray)"
  const primary = "var(--primary-red)"
  const textMuted = "var(--muted-gray)"

  return (
    <div
      className="min-h-screen px-4 py-10 flex justify-center"
      style={{ backgroundColor: bgPage }}
    >
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div
          className="rounded-2xl shadow-2xl overflow-hidden"
          style={{ backgroundColor: bgCard, border: `1px solid ${borderColor}` }}
        >
          {/* Tabs */}
          <div
            role="tablist"
            className="flex border-b"
            style={{ borderColor: borderColor, backgroundColor: "var(--bg-tabs)" }}
          >
            <button
              role="tab"
              onClick={() => setActiveTab("login")}
              className={`w-1/2 py-3 text-lg font-semibold transition-all duration-300`}
              style={{
                color: activeTab === "login" ? primary : textMuted,
                borderBottom: activeTab === "login" ? `2px solid ${primary}` : "2px solid transparent",
              }}
            >
              Login
            </button>
            <button
              role="tab"
              onClick={() => setActiveTab("signup")}
              className={`w-1/2 py-3 text-lg font-semibold transition-all duration-300`}
              style={{
                color: activeTab === "signup" ? primary : textMuted,
                borderBottom: activeTab === "signup" ? `2px solid ${primary}` : "2px solid transparent",
              }}
            >
              Sign Up
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 animate-fadeIn">
            {activeTab === "login" ? <Login /> : <Signup />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthTabs
