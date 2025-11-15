import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

export const usePostFeed = () => {
  const [posts, setPosts] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchFeed = async () => {
    try {
      const feedRes = await axios.get(BASE_URL + "/posts/feed", {
        withCredentials: true,
      });

      const profileRes = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true,
      });

      setPosts(feedRes.data.data);
      setCurrentUserId(profileRes.data._id);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  return {
    posts,
    setPosts,
    currentUserId,
    loading,
  };
};
