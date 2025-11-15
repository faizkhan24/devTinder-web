"use client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Body from "./components/Body";
import AuthTabs from "./components/AuthTabs";
import Profile from "./components/Profile";
import Login from "./components/Login";
import Feed from "./components/Feed";
import Connections from "./components/Connections";
import Requests from "./components/Requests";
import EditProfileWrapper from "./components/EditProfileWrapper";
import UserProfile from "./components/UserProfile";

import { Provider, useSelector } from "react-redux";
import appStore from "./utils/appStore";
import { useEffect } from "react";

function AppContent() {
  const mode = useSelector((store) => store.theme.mode);

  // 🌙 Apply dark/light class to <html>
  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<Body />}>
          <Route path="/" element={<Feed />} />
          <Route path="/login" element={<AuthTabs />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/connections" element={<Connections />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/edit-profile" element={<EditProfileWrapper />} />
          <Route path="/user/:id" element={<UserProfile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <Provider store={appStore}>
      <AppContent />
    </Provider>
  );
}

export default App;
