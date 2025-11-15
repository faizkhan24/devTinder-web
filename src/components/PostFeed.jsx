import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import {
  Heart,
  MessageCircle,
  Share2,
  Send,
  MoreHorizontal,
  Bookmark,
  ThumbsUp,
  Image,
  X,
  Trash2,
  ZoomIn,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import CreatePost from "./CreatePost";
import ImageModal from "./ImageModal";
import Loading from "./Loading";

const PostFeed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openComments, setOpenComments] = useState(null);
  const [newComment, setNewComment] = useState({});
  const [expandedPosts, setExpandedPosts] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);

  // Theme variables
  const bgCard = "var(--card-background)";
  const bgPage = "var(--background)";
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";

  const getPostFeed = async () => {
    try {
      const res = await axios.get(BASE_URL + "/posts/feed", {
        withCredentials: true,
      });
      setPosts(res.data.data);

      // Get current user ID from first post or API
      const userRes = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true,
      });
      setCurrentUserId(userRes.data._id);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPostFeed();
  }, []);

  const handleNewPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleLike = async (postId) => {
    try {
      const res = await axios.post(
        BASE_URL + `/posts/${postId}/like`,
        {},
        { withCredentials: true }
      );

      setPosts((prev) =>
        prev.map((post) =>
          post._id === postId ? { ...post, likes: res.data.data.likes } : post
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleCommentSubmit = async (postId) => {
    if (!newComment[postId]?.trim()) return;

    try {
      const res = await axios.post(
        BASE_URL + `/posts/${postId}/comment`,
        { content: newComment[postId] },
        { withCredentials: true }
      );

      setPosts((prev) =>
        prev.map((post) =>
          post._id === postId
            ? { ...post, comments: res.data.data.comments }
            : post
        )
      );

      setNewComment((prev) => ({ ...prev, [postId]: "" }));
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(BASE_URL + `/posts/${postId}`, {
        withCredentials: true,
      });

      setPosts((prev) => prev.filter((post) => post._id !== postId));
    } catch (err) {
      console.log(err);
    }
  };

  const toggleExpand = (postId) => {
    setExpandedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const formatTime = (date) => {
    const now = new Date();
    const posted = new Date(date);
    const diffMs = now - posted;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays}d ago`;
    return posted.toLocaleDateString();
  };

  const truncateText = (text, maxLength = 300) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength);
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen" style={{ backgroundColor: bgPage }}>
      <div className="max-w-[720px] mx-auto py-6 px-4">
        <CreatePost onPostCreated={handleNewPost} />

        <div className="space-y-5">
          {posts.length === 0 ? (
            <div className="text-center py-24">
              <div
                className="w-20 h-20 mx-auto mb-4 rounded-full border-2 flex items-center justify-center"
                style={{ backgroundColor: bgCard, borderColor: muted }}
              >
                <MessageCircle size={32} style={{ color: muted }} />
              </div>
              <div
                className="text-xl font-semibold mb-2"
                style={{ color: textColor }}
              >
                No posts yet
              </div>
              <p style={{ color: muted }}>
                Be the first to share something amazing!
              </p>
            </div>
          ) : (
            posts.map((post, index) => {
              const isLiked = post.likes.includes(currentUserId);
              const isExpanded = expandedPosts[post._id];
              const shouldTruncate = post.content.length > 300;
              const isOwnPost = post.userId._id === currentUserId;

              return (
                <motion.div
                  key={post._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-[#FF5A5F]/5 transition-all"
                  style={{ backgroundColor: bgCard, borderColor: muted }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#3A3A3A";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = muted;
                  }}
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3">
                        <img
                          src={post.userId.photoUrl}
                          alt={post.userId.firstName}
                          className="w-14 h-14 rounded-full object-cover ring-2 hover:ring-[#FF5A5F] transition-all cursor-pointer"
                          style={{ ringColor: muted }}
                        />
                        <div>
                          <h3
                            className="font-bold text-lg hover:text-[#4F9DFF] cursor-pointer transition-colors"
                            style={{ color: textColor }}
                          >
                            {post.userId.firstName} {post.userId.lastName}
                          </h3>
                          {post.userId.headline && (
                            <p className="text-sm" style={{ color: muted }}>
                              {post.userId.headline}
                            </p>
                          )}
                          <div
                            className="flex items-center gap-2 text-xs mt-1"
                            style={{ color: muted }}
                          >
                            <span className="font-medium">
                              {formatTime(post.createdAt)}
                            </span>
                            <span>•</span>
                            <span>🌐</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {isOwnPost && (
                          <button
                            onClick={() => handleDeletePost(post._id)}
                            className="hover:text-[#FF5A5F] p-2 rounded-full transition-all"
                            style={{
                              color: muted,
                              backgroundColor: "transparent",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = muted;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "transparent";
                            }}
                            title="Delete post"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                        <button
                          className="p-2 rounded-full transition-all"
                          style={{
                            color: muted,
                            backgroundColor: "transparent",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = muted;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor =
                              "transparent";
                          }}
                        >
                          <MoreHorizontal size={20} />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4">
                      <p
                        className="leading-relaxed text-base whitespace-pre-wrap"
                        style={{ color: textColor }}
                      >
                        {shouldTruncate && !isExpanded
                          ? truncateText(post.content)
                          : post.content}
                        {shouldTruncate && !isExpanded && "..."}
                      </p>
                      {shouldTruncate && (
                        <button
                          onClick={() => toggleExpand(post._id)}
                          className="text-[#4F9DFF] hover:text-[#FF5A5F] font-semibold mt-2 transition-colors"
                        >
                          {isExpanded ? "Show less" : "Show more"}
                        </button>
                      )}
                    </div>
                  </div>

                  {post.imageUrl && (
                    <div
                      className="relative group cursor-pointer"
                      onClick={() => setSelectedImage(post.imageUrl)}
                    >
                      <img
                        src={post.imageUrl}
                        alt="Post content"
                        className="w-full object-cover max-h-[600px]"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-all transform scale-90 group-hover:scale-100">
                          <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
                            <ZoomIn size={32} className="text-white" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div
                    className="px-5 py-3 flex items-center justify-between text-sm border-b"
                    style={{ color: muted, borderColor: muted }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        <div
                          className="w-6 h-6 rounded-full bg-gradient-to-br from-[#4F9DFF] to-[#2563EB] flex items-center justify-center border-2 shadow-lg"
                          style={{ borderColor: bgCard }}
                        >
                          <ThumbsUp size={12} className="text-white" />
                        </div>
                        <div
                          className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FF5A5F] to-[#DC2626] flex items-center justify-center border-2 shadow-lg"
                          style={{ borderColor: bgCard }}
                        >
                          <Heart size={12} className="text-white fill-white" />
                        </div>
                      </div>
                      <span className="hover:text-[#4F9DFF] cursor-pointer transition-colors font-medium">
                        {post.likes.length}{" "}
                        {post.likes.length === 1 ? "like" : "likes"}
                      </span>
                    </div>
                    <button
                      className="hover:text-[#4F9DFF] transition-colors font-medium"
                      onClick={() =>
                        setOpenComments(
                          openComments === post._id ? null : post._id
                        )
                      }
                    >
                      {post.comments.length}{" "}
                      {post.comments.length === 1 ? "comment" : "comments"}
                    </button>
                  </div>

                  <div
                    className="px-3 py-3 flex items-center justify-around border-b"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <button
                      onClick={() => handleLike(post._id)}
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all flex-1 justify-center font-semibold ${
                        isLiked
                          ? "text-[var(--info)]"
                          : "text-[var(--text-color)]"
                      }`}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "var(--border-color)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <ThumbsUp size={20} />
                      <span>Like</span>
                    </button>

                    <button
                      onClick={() =>
                        setOpenComments(
                          openComments === post._id ? null : post._id
                        )
                      }
                      className="flex items-center gap-2 px-4 py-3 rounded-xl transition-all flex-1 justify-center font-semibold text-[var(--text-color)]"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "var(--border-color)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <MessageCircle size={20} />
                      <span>Comment</span>
                    </button>

                    <button
                      className="flex items-center gap-2 px-4 py-3 rounded-xl transition-all flex-1 justify-center font-semibold text-[var(--text-color)]"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "var(--border-color)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <Share2 size={20} />
                      <span>Share</span>
                    </button>
                  </div>

                  <AnimatePresence>
                    {openComments === post._id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ backgroundColor: bgPage }}
                      >
                        <div
                          className="p-5 flex gap-3 border-b"
                          style={{ borderColor: muted }}
                        >
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF5A5F] to-[#FF7F50] flex items-center justify-center text-white font-bold flex-shrink-0 shadow-lg">
                            Y
                          </div>
                          <div className="flex-1 flex gap-2">
                            <input
                              type="text"
                              placeholder="Write a comment..."
                              value={newComment[post._id] || ""}
                              onChange={(e) =>
                                setNewComment((prev) => ({
                                  ...prev,
                                  [post._id]: e.target.value,
                                }))
                              }
                              onKeyPress={(e) =>
                                e.key === "Enter" &&
                                handleCommentSubmit(post._id)
                              }
                              className="flex-1 border rounded-full px-5 py-3 focus:outline-none focus:border-[#4F9DFF] focus:ring-2 focus:ring-[#4F9DFF]/20 transition-all"
                              style={{
                                backgroundColor: bgCard,
                                borderColor: muted,
                                color: textColor,
                              }}
                            />
                            <button
                              onClick={() => handleCommentSubmit(post._id)}
                              className="text-[#4F9DFF] p-3 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                              style={{ backgroundColor: "transparent" }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = muted;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "transparent";
                              }}
                              disabled={!newComment[post._id]?.trim()}
                            >
                              <Send size={20} />
                            </button>
                          </div>
                        </div>

                        {post.comments.length > 0 && (
                          <div className="px-5 py-4 space-y-4 max-h-[500px] overflow-y-auto">
                            {post.comments.map((comment) => (
                              <div key={comment._id} className="flex gap-3">
                                {/* Profile Image */}
                                <div
                                  className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0"
                                  style={{ backgroundColor: bgCard }}
                                >
                                  {comment?.userId?.photoUrl ? (
                                    <img
                                      src={comment.userId.photoUrl}
                                      alt="User"
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <div
                                      className="w-full h-full flex items-center justify-center text-[#FF7F50] font-bold"
                                      style={{ backgroundColor: muted }}
                                    >
                                      {comment?.userId?.firstName?.[0] || "U"}
                                    </div>
                                  )}
                                </div>

                                {/* Comment Body */}
                                <div className="flex-1">
                                  <div
                                    className="rounded-2xl px-4 py-3 border"
                                    style={{
                                      backgroundColor: bgCard,
                                      borderColor: muted,
                                    }}
                                  >
                                    <h4
                                      className="font-semibold mb-1"
                                      style={{ color: textColor }}
                                    >
                                      {comment?.userId?.firstName}{" "}
                                      {comment?.userId?.lastName}
                                    </h4>
                                    <p
                                      className="leading-relaxed"
                                      style={{ color: textColor }}
                                    >
                                      {comment.content}
                                    </p>
                                  </div>

                                  {/* Actions */}
                                  <div
                                    className="flex items-center gap-4 mt-2 px-2 text-xs"
                                    style={{ color: muted }}
                                  >
                                    <button className="hover:text-[#4F9DFF] transition-colors font-medium">
                                      Like
                                    </button>
                                    <button className="hover:text-[#4F9DFF] transition-colors font-medium">
                                      Reply
                                    </button>
                                    <span>{formatTime(comment.createdAt)}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <ImageModal
            imageUrl={selectedImage}
            onClose={() => setSelectedImage(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default PostFeed;
