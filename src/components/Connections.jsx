"use client"

import { useEffect, useState } from "react"
import { Heart, MessageCircle } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import axios from "axios"
import { addConnection } from "../utils/connectionSlice"
import { BASE_URL } from "../utils/constants"
import { Link } from "react-router-dom"
import Loading from "./Loading"

export default function ConnectionsList() {
  const [view, setView] = useState("cards")
  const connections = useSelector((store) => store.connections)
  const dispatch = useDispatch()

  const bgCard = "var(--card-background)";
  const bgPage = "var(--background)";
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";

  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      })
      dispatch(addConnection(res?.data?.data))
    } catch (err) {
      console.log(err.message)
    }
  }

  useEffect(() => {
    fetchConnections()
  }, [])

  const handleMessage = (connection) => {
    console.log(`Message ${connection.firstName}`)
  }

  const handleLike = (connection) => {
    console.log(`Liked ${connection.firstName}`)
  }

  if (!connections) return <Loading/>

  if (connections.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center" style={{ backgroundColor: bgPage }}>
        <Heart className="w-14 h-14 mb-4" style={{ color: primary }} />
        <h2 className="text-2xl font-semibold mb-2" style={{ color: textColor }}>No Connections Yet 😔</h2>
        <p className="text-sm max-w-md" style={{ color: muted }}>
          Once you connect with someone, they'll appear here!
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: bgPage, color: textColor }}>
      {/* Header */}
      <header className="sticky top-0 border-b backdrop-blur" style={{ borderColor: muted, backgroundColor: `${bgPage}95` }}>
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold" style={{ color: primary }}>Connections</h1>
            <div className="flex gap-2">
              <button
                onClick={() => setView("cards")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  view === "cards"
                    ? "text-white shadow-lg"
                    : "border hover:border-[#FF5A5F]"
                }`}
                style={view === "cards" 
                  ? { background: "linear-gradient(to bottom right, #FF5A5F, #FF7F50)" }
                  : { backgroundColor: bgCard, color: textColor, borderColor: muted }
                }
              >
                Cards
              </button>
              <button
                onClick={() => setView("list")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  view === "list"
                    ? "text-white shadow-lg"
                    : "border hover:border-[#FF5A5F]"
                }`}
                style={view === "list"
                  ? { background: "linear-gradient(to bottom right, #FF5A5F, #FF7F50)" }
                  : { backgroundColor: bgCard, color: textColor, borderColor: muted }
                }
              >
                List
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl">
        {view === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8">
            {connections.map((connection) => (
              <div
                key={connection._id}
                className="group relative overflow-hidden rounded-3xl border shadow-lg hover:shadow-[#FF5A5F]/20 hover:scale-[1.03] transition-all duration-300"
                style={{ backgroundColor: bgCard, borderColor: muted }}
              >
                {/* Image */}
                <div className="relative w-full h-72 overflow-hidden">
                  <img
                    src={connection.photoUrl || "/placeholder.svg"}
                    alt={`${connection.firstName} ${connection.lastName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent"></div>

                  {/* Age & Gender */}
                  {(connection.age || connection.gender) && (
                    <div className="absolute top-4 right-4 bg-[#FF5A5F]/90 px-3 py-1 rounded-full border border-[#FF7F50]/50 text-white text-sm font-semibold">
                      {connection.age} {connection.gender === "male" ? "👨" : "👩"}
                    </div>
                  )}
                </div>

                {/* Info Section */}
                <div className="p-6">
                  <Link to={`/user/${connection._id}`}>
                    <h2 className="text-xl font-bold mb-1" style={{ color: textColor }}>
                      {connection.firstName} {connection.lastName}
                    </h2>
                  </Link>
                  
                  <p className="text-sm mb-4 line-clamp-2" style={{ color: muted }}>{connection.about}</p>

                  {/* Skills */}
                  {connection.skills && connection.skills.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-semibold uppercase mb-2" style={{ color: "#FF7F50" }}>Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {connection.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 border rounded-full text-xs hover:border-[#FF5A5F] transition-colors"
                            style={{ backgroundColor: bgPage, borderColor: `${primary}30`, color: textColor }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t" style={{ borderColor: muted }}>
                    <button
                      onClick={() => handleMessage(connection)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#4F9DFF]/20 hover:bg-[#4F9DFF]/30 border border-[#4F9DFF]/50 text-[#4F9DFF] font-medium text-sm transition-colors"
                    >
                      <MessageCircle size={18} />
                      Message
                    </button>
                    <button
                      onClick={() => handleLike(connection)}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg hover:opacity-90 text-white font-semibold shadow-lg transition-all"
                      style={{ background: "linear-gradient(to bottom right, #FF5A5F, #FF7F50)" }}
                    >
                      <Heart size={18} fill="currentColor" />
                      Like
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // LIST VIEW
          <div className="space-y-4 p-8">
            {connections.map((connection) => (
              <div
                key={connection._id}
                className="flex items-center gap-4 p-4 rounded-2xl border hover:border-[#FF5A5F]/50 transition-all group"
                style={{ borderColor: muted, backgroundColor: bgCard }}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={connection.photoUrl || "/placeholder.svg"}
                    alt={`${connection.firstName} ${connection.lastName}`}
                    className="w-16 h-16 rounded-xl object-cover border"
                    style={{ borderColor: muted }}
                  />
                  {connection.age && (
                    <div className="absolute -bottom-1 -right-1 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: primary }}>
                      {connection.age}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link to={`/user/${connection._id}`}>
                    <h3 className="font-semibold text-lg" style={{ color: textColor }}>
                      {connection.firstName} {connection.lastName}
                    </h3>
                  </Link>
                  
                  <p className="text-sm mb-2 truncate" style={{ color: muted }}>{connection.about}</p>

                  {connection.skills && connection.skills.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {connection.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 text-xs rounded border"
                          style={{ backgroundColor: bgPage, color: textColor, borderColor: `${primary}30` }}
                        >
                          {skill}
                        </span>
                      ))}
                      {connection.skills.length > 3 && (
                        <span className="px-2 py-1 text-xs" style={{ color: muted }}>
                          +{connection.skills.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleMessage(connection)}
                    className="p-2 rounded-lg hover:bg-[#4F9DFF]/20 text-[#4F9DFF] transition-colors"
                  >
                    <MessageCircle size={18} />
                  </button>
                  <button
                    onClick={() => handleLike(connection)}
                    className="p-2 rounded-lg hover:bg-[#FF5A5F]/20 transition-colors"
                    style={{ color: primary }}
                  >
                    <Heart size={18} fill="currentColor" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}