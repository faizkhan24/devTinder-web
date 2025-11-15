import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";
import PostFeed from "./PostFeed";
import Loading from "./Loading";

const Feed = () => {
  const feed = useSelector((store) => store.feed);
  const mode = useSelector((store) => store.theme.mode); // 🌙 current theme

  const dispatch = useDispatch();

  const [tab, setTab] = useState("linkedin");
  const [posts, setPosts] = useState([]);

  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingPosts, setLoadingPosts] = useState(false);

  const getFeed = async () => {
    try {
      setLoadingUsers(true);
      const res = await axios.get(BASE_URL + "/feed", { withCredentials: true });
      dispatch(addFeed(res?.data?.data));
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const getPostFeed = async () => {
    try {
      setLoadingPosts(true);
      const res = await axios.get(BASE_URL + "/posts/feed", {
        withCredentials: true,
      });
      setPosts(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    if (tab === "linkedin") getPostFeed();
    if (tab === "tinder") getFeed();
  }, [tab]);

  return (
    <div
      className="max-w-2xl mx-auto mt-10"
      style={{ color: "var(--text-color)" }} // 🌈 Text adapts automatically
    >
      {/* 🌈 Tabs */}
      <div className="flex justify-center mb-8">
        <div
          className="relative border rounded-full p-1 flex items-center shadow-lg backdrop-blur-md"
          style={{
            backgroundColor: "var(--card-background)",
            borderColor: "var(--border-color)",
          }}
        >
          {/* LinkedIn Tab */}
          <button
            onClick={() => setTab("linkedin")}
            className={`px-6 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
              tab === "linkedin"
                ? "text-white shadow-md scale-105"
                : ""
            }`}
            style={{
              color: tab === "linkedin" ? "#fff" : "var(--muted-gray)",
              background:
                tab === "linkedin"
                  ? "var(--primary-gradient)"
                  : "transparent",
            }}
          >
            Feed
          </button>

          {/* Tinder Tab */}
          <button
            onClick={() => setTab("tinder")}
            className={`px-6 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
              tab === "tinder"
                ? "text-white shadow-md scale-105"
                : ""
            }`}
            style={{
              color: tab === "tinder" ? "#fff" : "var(--muted-gray)",
              background:
                tab === "tinder"
                  ? "linear-gradient(90deg, var(--info), var(--success))"
                  : "transparent",
            }}
          >
            Find Matches
          </button>
        </div>
      </div>

      {/* 🌍 Conditional Rendering */}
      {tab === "tinder" ? (
        <>
          {loadingUsers ? (
            <Loading />
          ) : (
            <div className="flex justify-center items-center my-10">
              <div
                className="relative w-full max-w-sm mx-auto"
                style={{ height: "700px" }}
              >
                {feed && feed.length > 0 ? (
                  feed.map((user, index) => (
                    <UserCard
                      key={user._id}
                      user={user}
                      index={index}
                      totalCards={feed.length}
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center min-h-[70vh]">
                    <h1
                      className="text-2xl font-bold mb-2"
                      style={{ color: "var(--primary-red)" }}
                    >
                      No More Users
                    </h1>
                    <p style={{ color: "var(--muted-gray)" }}>
                      Check back later for new profiles!
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          {loadingPosts ? <Loading /> : <PostFeed posts={posts} />}
        </>
      )}
    </div>
  );
};

export default Feed;
