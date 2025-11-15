"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { BASE_URL } from "../utils/constants"
import { useDispatch, useSelector } from "react-redux"
import { addRequests, removeRequest } from "../utils/requestSlice"
import { Heart, MessageCircle, X, Check } from "lucide-react"
import { Link } from "react-router-dom"
import Loading from "./Loading"

export default function Requests() {
  const requests = useSelector((store) => store.requests)
  const dispatch = useDispatch()
  const [view, setView] = useState("cards");

  // Theme variables - just like EditProfile and ConnectionsList
  const bgCard = "var(--card-background)";
  const bgPage = "var(--background)";
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";

  const reviewRequest = async(status,_id)=>{
    try{
      const res = await axios.post(BASE_URL+"/request/review/"+status+"/"+_id,{},{withCredentials:true})
      dispatch(removeRequest(_id));
    }
    
    catch(err){
      console.log(err.message);
      
    }
  }

  const fetchRequest = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/requests/received`, {
        withCredentials: true,
      })

      if (res?.data?.data) {
        dispatch(addRequests(res.data.data))
        console.log("Fetched requests:", res.data.data)
      }
    } catch (err) {
      console.error("Error fetching requests:", err)
    }
  }

  useEffect(() => {
    fetchRequest()
  }, [])

  if(!requests) return <Loading/>

  if (requests.length === 0)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ backgroundColor: bgPage }}>
        <div className="text-center">
          <Heart size={64} className="mx-auto mb-4" style={{ color: muted }} />
          <h2 className="text-2xl font-bold mb-2" style={{ color: textColor }}>
            No Requests
          </h2>
          <p className="text-lg" style={{ color: muted }}>
            You'll see connection requests here
          </p>
        </div>
      </div>
    )

  return (
    <div className="min-h-screen" style={{ backgroundColor: bgPage }}>
      <header
        className="sticky top-0 border-b"
        style={{ borderColor: muted, backgroundColor: `${bgPage}95` }}
      >
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" style={{ color: primary }}>
                Requests
              </h1>
              <p className="text-sm mt-1" style={{ color: muted }}>
                {requests.length} pending connection request{requests.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setView("cards")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${view === "cards" ? "text-white" : ""}`}
                style={{
                  backgroundColor: view === "cards" ? primary : bgCard,
                  color: view === "cards" ? textColor : muted,
                  border: `1px solid ${view === "cards" ? primary : muted}`,
                }}
              >
                Cards
              </button>
              <button
                onClick={() => setView("list")}
                className="px-4 py-2 rounded-lg font-medium transition-all"
                style={{
                  backgroundColor: view === "list" ? primary : bgCard,
                  color: view === "list" ? textColor : muted,
                  border: `1px solid ${view === "list" ? primary : muted}`,
                }}
              >
                List
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl">
        {view === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {requests.map((request) => {
              const user = request.fromUserId
              return (
                <div
                  key={request._id}
                  className="group relative overflow-hidden rounded-2xl border shadow-lg hover:shadow-2xl transition-all duration-300"
                  style={{ backgroundColor: bgCard, borderColor: muted }}
                >
                  {/* Image */}
                  <div className="relative w-full h-80 overflow-hidden">
                    <img
                      src={user.photoUrl || "/placeholder.svg"}
                      alt={`${user.firstName} ${user.lastName}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                      style={{
                        backgroundImage:
                          "linear-gradient(to top, rgba(13, 13, 13, 0.9), rgba(13, 13, 13, 0.2), transparent)",
                      }}
                    ></div>

                    {/* Age Badge */}
                    {user.age && (
                      <div
                        className="absolute top-4 right-4 backdrop-blur-sm px-3 py-1 rounded-full border"
                        style={{
                          backgroundColor: "rgba(255, 90, 95, 0.9)",
                          borderColor: "rgba(255, 90, 95, 0.5)",
                          color: "#F5F5F5",
                        }}
                      >
                        <span className="text-sm font-semibold">{user.age} years old</span>
                      </div>
                    )}

                    {/* NEW Request Badge */}
                    <div
                      className="absolute top-4 left-4 backdrop-blur-sm px-3 py-1 rounded-full border"
                      style={{
                        backgroundColor: "rgba(255, 127, 80, 0.9)",
                        borderColor: "rgba(255, 127, 80, 0.5)",
                        color: "#F5F5F5",
                      }}
                    >
                      <span className="text-xs font-bold uppercase tracking-wide">New Request</span>
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className="p-5">
                    {/* Name */}
                    <Link to={`/user/${user._id}`}>
                      <h2 className="text-xl font-bold mb-1" style={{ color: textColor }}>
                        {user.firstName} {user.lastName}
                      </h2>
                    </Link>

                    {/* About */}
                    <p className="text-sm mb-3 line-clamp-2" style={{ color: muted }}>
                      {user.about}
                    </p>

                    {/* Skills */}
                    {user.skills && user.skills.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs font-semibold uppercase mb-2" style={{ color: muted }}>
                          Skills
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {user.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-full text-xs font-medium border"
                              style={{
                                backgroundColor: "rgba(79, 157, 255, 0.15)",
                                borderColor: "rgba(79, 157, 255, 0.3)",
                                color: "#4F9DFF",
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t" style={{ borderColor: muted }}>
                      <button
                        onClick={() => reviewRequest("rejected",request._id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg font-medium text-sm transition-all border"
                        style={{
                          backgroundColor: "rgba(255, 90, 95, 0.15)",
                          borderColor: "rgba(255, 90, 95, 0.5)",
                          color: "#FF5A5F",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = "rgba(255, 90, 95, 0.25)"
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = "rgba(255, 90, 95, 0.15)"
                        }}
                        aria-label="Reject"
                      >
                        <X size={18} />
                        Reject
                      </button>

                      <button
                        onClick={() => reviewRequest("accepted",request._id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg font-semibold text-sm shadow-lg transition-all"
                        style={{
                          backgroundColor: "#FF5A5F",
                          color: "#F5F5F5",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = "#FF7F50"
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = "#FF5A5F"
                        }}
                        aria-label="Accept"
                      >
                        <Check size={18} />
                        Accept
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-3 p-6">
            {requests.map((request) => {
              const user = request.fromUserId
              return (
                <div
                  key={request._id}
                  className="flex items-center gap-4 p-4 rounded-xl border transition-all group"
                  style={{ backgroundColor: bgCard, borderColor: muted }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${bgCard}cc`
                    e.currentTarget.style.borderColor = "rgba(255, 90, 95, 0.3)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = bgCard
                    e.currentTarget.style.borderColor = muted
                  }}
                >
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={user.photoUrl || "/placeholder.svg"}
                      alt={`${user.firstName} ${user.lastName}`}
                      className="w-16 h-16 rounded-lg object-cover border"
                      style={{ borderColor: muted }}
                    />
                    {user.age && (
                      <div
                        className="absolute -bottom-1 -right-1 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "#FF5A5F", color: "#F5F5F5" }}
                      >
                        {user.age}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link to={`/user/${user._id}`}>
                      <h3 className="font-semibold text-lg" style={{ color: textColor }}>
                        {user.firstName} {user.lastName}
                      </h3>
                    </Link>
                 
                    <p className="text-sm mb-2 truncate" style={{ color: muted }}>
                      {user.about}
                    </p>

                    {/* Skills */}
                    {user.skills && user.skills.length > 0 && (
                      <div className="flex gap-2 flex-wrap">
                        {user.skills.slice(0, 2).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 text-xs rounded font-medium border"
                            style={{
                              backgroundColor: "rgba(79, 157, 255, 0.15)",
                              borderColor: "rgba(79, 157, 255, 0.3)",
                              color: "#4F9DFF",
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                        {user.skills.length > 2 && (
                          <span className="px-2 py-1 text-xs" style={{ color: muted }}>
                            +{user.skills.length - 2} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => reviewRequest("rejected",request._id)}
                      className="p-2 rounded-lg transition-colors"
                      style={{ color: "#FF5A5F" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(255, 90, 95, 0.15)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent"
                      }}
                      aria-label="Reject"
                    >
                      <X size={18} />
                    </button>
                    <button
                      onClick={() => reviewRequest("accepted",request._id)}
                      className="p-2.5 rounded-lg transition-colors"
                      style={{ color: "#FF5A5F" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "rgba(255, 90, 95, 0.15)"
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent"
                      }}
                      aria-label="Accept"
                    >
                      <Check size={18} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}