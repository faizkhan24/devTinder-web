// EditProfileWrapper.jsx
import React from "react";
import { useSelector } from "react-redux";
import EditProfile from "./EditProfile";

const EditProfileWrapper = () => {
  const user = useSelector((store) => store.user);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[#9CA3AF]">
        Loading user data...
      </div>
    );
  }

  return <EditProfile user={user} />;
};

export default EditProfileWrapper;
