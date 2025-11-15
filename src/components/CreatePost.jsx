"use client"

import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { toast } from "react-hot-toast";
import { Heart, MessageCircle, Share2, Send, MoreHorizontal, Bookmark, ThumbsUp, Image, X } from "lucide-react";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";

// CreatePost Component
const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const user = useSelector((store) => store.user);

  // Theme variables
  const bgCard = "var(--card-background)";
  const bgInput = "var(--input-background)"; // for textareas/inputs
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";

  const handlePost = async () => {
    if (!content.trim() && !imageUrl.trim()) {
      toast.error("Post cannot be empty!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        BASE_URL + "/posts",
        { content, imageUrl },
        { withCredentials: true }
      );
      toast.success("Post created successfully!");
      setContent("");
      setImageUrl("");
      setIsExpanded(false);
      onPostCreated(res.data.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to create post!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl p-5 mb-5 shadow-xl"
      style={{ backgroundColor: bgCard, border: `1px solid ${muted}` }}
    >
      {!isExpanded ? (
        <div className="flex gap-4">
          <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
            {user?.photoUrl ? (
              <img
                src={user.photoUrl}
                alt="Me"
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{ background: `linear-gradient(45deg, ${primary}, #FF7F50)` }}
              >
                {user?.firstName?.[0] || "U"}
              </div>
            )}
          </div>

          <button
            onClick={() => setIsExpanded(true)}
            className="flex-1 text-left px-5 py-3.5 rounded-full font-medium transition-all"
            style={{
              backgroundColor: bgInput,
              color: muted,
              border: `1px solid ${muted}`,
            }}
          >
            Share your thoughts...
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <h3 className="font-bold text-xl" style={{ color: textColor }}>Create Post</h3>
            <button
              onClick={() => {
                setIsExpanded(false);
                setContent("");
                setImageUrl("");
              }}
              className="p-2 rounded-full transition-all"
              style={{ color: muted }}
            >
              <X size={20} />
            </button>
          </div>

          <textarea
            className="w-full rounded-2xl px-5 py-4 text-base resize-none focus:outline-none focus:ring-2 transition-all"
            rows="5"
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              backgroundColor: bgInput,
              border: `1px solid ${muted}`,
              color: textColor,
              placeholderColor: muted,
            }}
            autoFocus
          />

          {imageUrl && (
            <div className="relative group">
              <img
                src={imageUrl}
                alt="Preview"
                className="w-full rounded-2xl max-h-[350px] object-cover"
                style={{ border: `1px solid ${muted}` }}
                onError={(e) => {
                  e.target.style.display = "none";
                  toast.error("Invalid image URL");
                }}
              />
              <button
                onClick={() => setImageUrl("")}
                className="absolute top-3 right-3 p-2.5 rounded-full transition-all"
                style={{ backgroundColor: `${bgInput}CC`, color: textColor }}
              >
                <X size={18} />
              </button>
            </div>
          )}

          <div className="flex items-center gap-2">
            <div className="flex-1 relative">
              <Image
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2"
                style={{ color: muted }}
              />
              <input
                type="text"
                placeholder="Add image URL (optional)"
                className="w-full rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all"
                style={{
                  backgroundColor: bgInput,
                  border: `1px solid ${muted}`,
                  color: textColor,
                  placeholderColor: muted,
                }}
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => {
                setContent("");
                setImageUrl("");
              }}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl border font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                borderColor: muted,
                color: muted,
                backgroundColor: bgInput,
              }}
            >
              Clear
            </button>
            <button
              onClick={handlePost}
              disabled={loading || (!content.trim() && !imageUrl.trim())}
              className="px-8 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                background: `linear-gradient(90deg, ${primary}, #FF7F50)`,
                color: "#F5F5F5",
              }}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Posting...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Post
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default CreatePost;
