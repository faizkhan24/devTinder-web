import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Calendar, Briefcase, MapPin, Code, Heart, Award } from 'lucide-react';
import { useSelector } from 'react-redux';
import Loading from './Loading';

const ViewProfile = ({ user }) => {
  const navigate = useNavigate();

  const connections = useSelector((store) => store.connections);

  const skillsArray =
    typeof user?.skills === "string"
      ? user.skills.split(",").map((s) => s.trim())
      : Array.isArray(user?.skills)
      ? user.skills
      : [];

  if (!user) return <Loading />;

  return (
    <div
      className="min-h-screen p-4 md:p-8"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--text-color)",
        transition: "0.3s ease"
      }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Profile Card */}
        <div
          className="card shadow-2xl rounded-3xl overflow-hidden mb-8"
          style={{ backgroundColor: "var(--card-background)" }}
        >
          {/* Cover Photo */}
          <div className="relative h-64 md:h-80">
            <img
              src={
                user.coverPhotoUrl ||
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
              <div
                className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 p-1 bg-gradient-to-tr from-[#FF5A5F] to-[#FF7F50]"
                style={{ borderColor: "var(--card-background)" }}
              >
                <img
                  src={user.photoUrl}
                  alt={user.firstName}
                  className="w-full h-full rounded-full object-cover border-4"
                  style={{ borderColor: "var(--card-background)" }}
                />
              </div>
              <div
                className="absolute top-2 right-2 w-5 h-5 rounded-full border-4"
                style={{
                  backgroundColor: "var(--success)",
                  borderColor: "var(--card-background)"
                }}
              ></div>
            </div>

            {/* Info Section */}
            <div className="flex-1 mt-6 md:mt-10">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center">

                <div>
                  <h1 className="text-3xl py-5 font-bold">
                    {user.firstName} {user.lastName}
                  </h1>

                  <p
                    className="text-lg"
                    style={{ color: "var(--primary-red)" }}
                  >
                    {user.role || "Developer"}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm mt-2" style={{ color: "var(--muted-gray)" }}>
                    {user.company && (
                      <p className="flex items-center gap-1">
                        <Briefcase size={16} /> {user.company}
                      </p>
                    )}

                    {user.location && (
                      <p className="flex items-center gap-1">
                        <MapPin size={16} /> {user.location}
                      </p>
                    )}

                    <p className="flex items-center gap-1">
                      <User size={16} /> {user.age} • {user.gender}
                    </p>
                  </div>
                </div>

                {/* Edit Profile Button */}
                <button
                  onClick={() => navigate("/edit-profile")}
                  className="btn bg-gradient-to-r from-[#FF5A5F] to-[#FF7F50] border-none font-semibold rounded-full hover:scale-105 transition-transform mt-4 md:mt-0 text-white"
                >
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT COLUMN */}
          <div className="space-y-6">

            {/* Stats */}
            <div
              className="card p-6 rounded-2xl"
              style={{ backgroundColor: "var(--card-background)" }}
            >
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Award style={{ color: "var(--primary-red)" }} /> Profile Insights
              </h2>

              <div className="grid grid-cols-3 gap-3">

                <div
                  className="p-3 text-center rounded-xl"
                  style={{ backgroundColor: "var(--background)" }}
                >
                  <p
                    className="text-2xl font-bold"
                    style={{ color: "var(--primary-red)" }}
                  >
                    {connections?.length || 0}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "var(--muted-gray)" }}>
                    Matches
                  </p>
                </div>

                <div
                  className="p-3 text-center rounded-xl"
                  style={{ backgroundColor: "var(--background)" }}
                >
                  <p
                    className="text-2xl font-bold"
                    style={{ color: "var(--info)" }}
                  >
                    48
                  </p>
                  <p className="text-xs mt-1" style={{ color: "var(--muted-gray)" }}>
                    Messages
                  </p>
                </div>

                <div
                  className="p-3 text-center rounded-xl"
                  style={{ backgroundColor: "var(--background)" }}
                >
                  <p
                    className="text-2xl font-bold"
                    style={{ color: "var(--warning)" }}
                  >
                    92
                  </p>
                  <p className="text-xs mt-1" style={{ color: "var(--muted-gray)" }}>
                    Likes
                  </p>
                </div>

              </div>
            </div>

            {/* Contact */}
            <div
              className="card p-6 rounded-2xl"
              style={{ backgroundColor: "var(--card-background)" }}
            >
              <h2 className="text-xl font-bold flex items-center gap-2 mb-3">
                <Mail style={{ color: "var(--primary-red)" }} /> Contact
              </h2>
              <p style={{ color: "var(--muted-gray)" }}>{user.emailId}</p>
            </div>

            {/* Member Since */}
            <div
              className="card p-6 rounded-2xl"
              style={{ backgroundColor: "var(--card-background)" }}
            >
              <div className="flex items-center gap-3">
                <Calendar style={{ color: "var(--primary-red)" }} />
                <div>
                  <p className="text-sm" style={{ color: "var(--muted-gray)" }}>
                    Member since
                  </p>
                  <p className="font-semibold">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 space-y-6">

            {/* About */}
            <div
              className="card p-6 rounded-2xl"
              style={{ backgroundColor: "var(--card-background)" }}
            >
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <User style={{ color: "var(--primary-red)" }} /> About Me
              </h2>
              <p style={{ color: "var(--muted-gray)" }} className="leading-relaxed">
                {user.about}
              </p>
            </div>

            {/* Skills */}
            <div
              className="card p-6 rounded-2xl"
              style={{ backgroundColor: "var(--card-background)" }}
            >
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Code style={{ color: "var(--primary-red)" }} /> Tech Stack
              </h2>

              <div className="flex flex-wrap gap-3">
                {skillsArray.length > 0 ? (
                  skillsArray.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 rounded-full text-sm font-medium border"
                      style={{
                        backgroundColor: "var(--background)",
                        borderColor: "var(--primary-red)",
                        color: "var(--primary-red)",
                      }}
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p style={{ color: "var(--muted-gray)" }}>No skills added yet.</p>
                )}
              </div>
            </div>

            {/* CTA */}
            <div
              className="card p-6 text-center rounded-2xl"
              style={{ backgroundColor: "var(--card-background)" }}
            >
              <Heart size={40} className="mx-auto mb-4" style={{ color: "var(--primary-red)" }} />
              <p style={{ color: "var(--muted-gray)" }} className="mb-4">
                Start connecting with more developers!
              </p>
              <button className="btn bg-gradient-to-r from-[#FF5A5F] to-[#FF7F50] border-none text-white rounded-full hover:scale-105 transition-transform">
                Explore Developers
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewProfile;
