// UserCard.jsx
import { useState, useRef } from "react";
import { Sparkles, Heart, X, Star } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user, index, totalCards }) => {
  const dispatch = useDispatch();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [isExiting, setIsExiting] = useState(false);
  const cardRef = useRef(null);

  // Theme variables
  const bgCard = "var(--card-background)";
  const bgPage = "var(--background)";
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";

  // Only make the top 3 cards interactive
  const isInteractive = index === 0;
  const isVisible = index < 3;

  const handleSendRequest = async (status, userId) => {
    try {
      await axios.post(
        `${BASE_URL}/request/send/${status}/${userId}`,
        {},
        { withCredentials: true }
      );
      dispatch(removeUserFromFeed(userId));
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleSwipe = (direction) => {
    setIsExiting(true);
    const exitX = direction === "right" ? 1000 : -1000;
    setPosition({ x: exitX, y: 0 });

    setTimeout(() => {
      handleSendRequest(direction === "right" ? "interested" : "ignored", user._id);
    }, 300);
  };

  // Mouse events
  const handleMouseDown = (e) => {
    if (!isInteractive) return;
    setIsDragging(true);
    setStartPos({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !isInteractive) return;
    setPosition({ x: e.clientX - startPos.x, y: (e.clientY - startPos.y) * 0.5 });
  };

  const handleMouseUp = () => {
    if (!isInteractive) return;
    setIsDragging(false);
    const threshold = 150;
    if (position.x > threshold) handleSwipe("right");
    else if (position.x < -threshold) handleSwipe("left");
    else setPosition({ x: 0, y: 0 });
  };

  // Touch events
  const handleTouchStart = (e) => {
    if (!isInteractive) return;
    const touch = e.touches[0];
    setIsDragging(true);
    setStartPos({ x: touch.clientX - position.x, y: touch.clientY - position.y });
  };

  const handleTouchMove = (e) => {
    if (!isDragging || !isInteractive) return;
    const touch = e.touches[0];
    setPosition({ x: touch.clientX - startPos.x, y: (touch.clientY - startPos.y) * 0.5 });
  };

  const handleTouchEnd = () => {
    if (!isInteractive) return;
    setIsDragging(false);
    const threshold = 150;
    if (position.x > threshold) handleSwipe("right");
    else if (position.x < -threshold) handleSwipe("left");
    else setPosition({ x: 0, y: 0 });
  };

  if (!isVisible) return null;

  const rotation = isInteractive ? position.x / 20 : 0;
  const likeOpacity = isInteractive ? Math.min(position.x / 150, 1) : 0;
  const nopeOpacity = isInteractive ? Math.min(-position.x / 150, 1) : 0;

  const scale = 1 - index * 0.05;
  const yOffset = index * 10;
  const zIndex = totalCards - index;

  return (
    <div
      className="absolute inset-0 touch-none"
      style={{ zIndex, pointerEvents: isInteractive ? "auto" : "none" }}
    >
      <div
        ref={cardRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{
          transform: isInteractive
            ? `translateX(${position.x}px) translateY(${position.y}px) rotate(${rotation}deg)`
            : `translateY(${yOffset}px) scale(${scale})`,
          transition: isDragging || !isInteractive ? "none" : "transform 0.3s ease-out",
          cursor: isInteractive ? (isDragging ? "grabbing" : "grab") : "default",
        }}
        className="relative w-full"
      >
        {/* LIKE Badge */}
         {isInteractive && (
          <div
            style={{ opacity: likeOpacity }}
            className="absolute top-12 right-8 z-10 border-4 border-[#27AE60] text-[#27AE60] font-black text-5xl px-6 py-3 rotate-[20deg] pointer-events-none"
          >
            LIKE
          </div>
        )}

        {/* NOPE Badge */}
        {isInteractive && (
          <div
            style={{ opacity: nopeOpacity }}
            className="absolute top-12 left-8 z-10 border-4 border-[#FF5A5F] text-[#FF5A5F] font-black text-5xl px-6 py-3 rotate-[-20deg] pointer-events-none"
          >
            NOPE
          </div>
        )}

        {/* Main Card */}
        <div
          className="rounded-3xl mx-5 sm:mx-0 overflow-hidden shadow-2xl border"
          style={{ backgroundColor: bgCard, borderColor: muted }}
        >
          {/* Photo Section */}
          <div className="relative h-[350px] overflow-hidden">
            <img
              src={user.photoUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800"}
              alt={user.firstName}
              className="w-full h-full object-cover"
              draggable="false"
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: "linear-gradient(to top, rgba(13,13,13,0.9), rgba(13,13,13,0.2), transparent)"
              }}
            ></div>

            {/* Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6" style={{ color: textColor }}>
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-4xl font-bold mb-1 text-white" >
                    <Link to={`/user/${user._id}`}>
                      {user.firstName} {user.lastName}
                    </Link>
                    , {user.age}
                  </h2>
                  <p className="text-base capitalize text-white">{user.gender}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="p-6 space-y-5">
            {user.about && (
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-base" style={{ color: textColor }}>
                  <Sparkles className="w-5 h-5" style={{ color: primary }} />
                  About
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: muted }}>{user.about}</p>
              </div>
            )}

            {user.skills && (
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2 text-base" style={{ color: textColor }}>
                  <Star className="w-5 h-5" style={{ color: primary }} />
                  Skills & Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(user.skills) ? user.skills : user.skills.split(",")).map((skill, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full text-sm font-medium border transition-colors"
                      style={{
                        backgroundColor: bgCard,
                        borderColor: muted,
                        color: textColor,
                      }}
                    >
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        {isInteractive && (
          <div className="flex justify-center my-20 items-center gap-6 mt-4 sm:mt-8">
            <button
              onClick={() => handleSwipe("left")}
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-transform"
              style={{
                backgroundColor: bgCard,
                border: `2px solid ${primary}`,
                color: primary,
              }}
            >
              <X className="w-8 h-8" />
            </button>

            <button
              onClick={() => handleSwipe("right")}
              className="w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-transform"
              style={{
                background: `linear-gradient(135deg, ${primary}, #FF7F50)`,
              }}
            >
              <Heart className="w-10 h-10 text-white fill-white" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCard;
