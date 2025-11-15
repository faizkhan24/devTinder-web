import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addProfile } from "../utils/userProfileSlice";
import {
  User,
  Mail,
  Calendar,
  Briefcase,
  MapPin,
  Code,
  Heart,
  Award,
} from "lucide-react";

const UserProfile = () => {
  const { id } = useParams(); // /user/:id
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const profile = useSelector((store) => store.profile);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/user/${id}`, {
          withCredentials: true,
        });
        dispatch(addProfile(res.data.data));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0D0D0D]">
        <span className="loading loading-spinner loading-lg text-[#FF5A5F]"></span>
      </div>
    );

  if (!profile)
    return (
      <p className="text-center text-red-500 mt-10">User not found</p>
    );

  const skillsArray =
    typeof profile.skills === "string"
      ? profile.skills.split(",").map((s) => s.trim())
      : Array.isArray(profile.skills)
      ? profile.skills
      : [];

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F5F5F5] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Profile Card */}
        <div className="card bg-[#1A1A1A] shadow-2xl rounded-3xl overflow-hidden mb-8">
          {/* Cover Photo */}
          <div className="relative h-64 md:h-80">
            <img
              src={
                profile.coverPhotoUrl ||
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200"
              }
              alt="Cover"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60"></div>
          </div>

          {/* Profile Header */}
          <div className="p-6 md:p-10 flex flex-col md:flex-row gap-6 -mt-20 md:-mt-24 relative">
            {/* Profile Picture */}
            <div className="relative">
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-[#1A1A1A] p-1 bg-gradient-to-tr from-[#FF5A5F] to-[#FF7F50]">
                <img
                  src={
                    profile.photoUrl ||
                    "https://via.placeholder.com/150"
                  }
                  alt={profile.firstName}
                  className="w-full h-full rounded-full object-cover border-4 border-[#1A1A1A]"
                />
              </div>
              <div className="absolute top-2 right-2 w-5 h-5 bg-[#27AE60] rounded-full border-4 border-[#1A1A1A]"></div>
            </div>

            {/* Info Section */}
            <div className="flex-1 mt-6 md:mt-10">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                <div>
                  <h1 className="text-3xl font-bold">
                    {profile.firstName} {profile.lastName}
                  </h1>
                  <p className="text-[#FF5A5F] text-lg">
                    {profile.role || "Developer"}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-[#9CA3AF] mt-2">
                    {profile.company && (
                      <p className="flex items-center gap-1">
                        <Briefcase size={16} />
                        {profile.company}
                      </p>
                    )}
                    {profile.location && (
                      <p className="flex items-center gap-1">
                        <MapPin size={16} />
                        {profile.location}
                      </p>
                    )}
                    <p className="flex items-center gap-1">
                      <User size={16} />
                      {profile.age} • {profile.gender}
                    </p>
                  </div>
                </div>
                {/* No Edit Button here */}
              </div>
            </div>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Profile Stats */}
            <div className="card bg-[#1A1A1A] p-6 rounded-2xl">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Award className="text-[#FF5A5F]" /> Profile Insights
              </h2>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#0D0D0D] p-3 text-center rounded-xl">
                  <p className="text-2xl font-bold text-[#FF5A5F]">124</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Matches</p>
                </div>
                <div className="bg-[#0D0D0D] p-3 text-center rounded-xl">
                  <p className="text-2xl font-bold text-[#4F9DFF]">48</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Messages</p>
                </div>
                <div className="bg-[#0D0D0D] p-3 text-center rounded-xl">
                  <p className="text-2xl font-bold text-[#F4D03F]">92</p>
                  <p className="text-xs text-[#9CA3AF] mt-1">Likes</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="card bg-[#1A1A1A] p-6 rounded-2xl">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-3">
                <Mail className="text-[#FF5A5F]" /> Contact
              </h2>
              <p className="text-[#9CA3AF]">{profile.emailId}</p>
            </div>

            {/* Member Since */}
            <div className="card bg-[#1A1A1A] p-6 rounded-2xl">
              <div className="flex items-center gap-3">
                <Calendar className="text-[#FF5A5F]" />
                <div>
                  <p className="text-sm text-[#9CA3AF]">Member since</p>
                  <p className="font-semibold">
                    {new Date(profile.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <div className="card bg-[#1A1A1A] p-6 rounded-2xl">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <User className="text-[#FF5A5F]" /> About Me
              </h2>
              <p className="text-[#9CA3AF] leading-relaxed">
                {profile.about || "No bio added yet."}
              </p>
            </div>

            {/* Skills */}
            <div className="card bg-[#1A1A1A] p-6 rounded-2xl">
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Code className="text-[#FF5A5F]" /> Tech Stack
              </h2>
              <div className="flex flex-wrap gap-3">
                {skillsArray.length > 0 ? (
                  skillsArray.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 rounded-full text-sm font-medium border border-[#FF5A5F] text-[#FF5A5F] bg-[#0D0D0D]"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-[#9CA3AF]">No skills added yet.</p>
                )}
              </div>
            </div>

            {/* Activity */}
            <div className="card bg-[#1A1A1A] p-6 text-center rounded-2xl">
              <Heart size={40} className="mx-auto mb-4 text-[#FF5A5F]" />
              <p className="text-[#9CA3AF] mb-4">
                Connect and collaborate with more developers!
              </p>
              <button className="btn bg-gradient-to-r from-[#FF5A5F] to-[#FF7F50] border-none text-[#F5F5F5] rounded-full hover:scale-105 transition-transform">
                Explore Developers
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
