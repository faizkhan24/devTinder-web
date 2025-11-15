import React, { useEffect } from "react";
import Navbar from "./Navbar";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";

const Body = () => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const mode = useSelector((store) => store.theme.mode); // 🌙 Get mode (light/dark)

  const navigate = useNavigate();

  const fetchUser = async () => {
    if (user) return;

    try {
      const res = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true,
      });
      dispatch(addUser(res.data));
    } catch (err) {
      if (err.status === 401) {
        navigate("/login");
      }
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div
      style={{
        backgroundColor: "var(--background)",  // 🎨 auto-switch dark/light
        color: "var(--text-color)",            // 🎨 global text color
        minHeight: "100vh",                    // make full background
        transition: "all 0.3s ease",           // smooth transition when switching
      }}
    >
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Body;
