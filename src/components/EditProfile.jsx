import { useState } from "react";
import { Camera, User, Sparkles, Check, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();

  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age);
  const [gender, setGender] = useState(user.gender);
  const [about, setAbout] = useState(user.about);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [skills, setSkills] = useState(user.skills.join(", "));
  const [coverPhotoUrl, setCoverPhotoUrl] = useState(user.coverPhotoUrl);
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const saveProfile = async () => {
    setError("");
    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          photoUrl,
          coverPhotoUrl,
          about,
          skills: skills.split(",").map((s) => s.trim()),
          age,
          gender,
        },
        { withCredentials: true }
      );

      dispatch(addUser(res?.data?.data));

      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const bgCard = "var(--card-background)";
  const bgPage = "var(--background)";
  const textColor = "var(--text-color)";
  const muted = "var(--muted-gray)";
  const primary = "var(--primary-red)";
  const success = "var(--primary-orange)"; // fallback for toast color

  const inputStyle = {
    backgroundColor: bgPage,
    color: textColor,
    borderColor: muted,
    borderWidth: "1px",
  };

  return (
    <div
      className="min-h-screen p-4 md:p-8 transition-colors duration-300"
      style={{ backgroundColor: bgPage, color: textColor }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Edit Profile</h1>
          <p className="text-lg" style={{ color: muted }}>
            Make your profile shine ✨
          </p>
        </div>

        <div className="grid max-w-7xl mx-auto gap-8 items-start">
          <div className="space-y-4">
            {/* Cover Photo */}
            <div className="rounded-3xl p-6 shadow-xl" style={{ backgroundColor: bgCard }}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Camera className="w-5 h-5" style={{ color: primary }} /> Cover Photo
              </h2>

              <div>
                <div
                  className="relative w-full h-48 mb-4 rounded-2xl overflow-hidden border"
                  style={{ borderColor: muted }}
                >
                  <img
                    src={coverPhotoUrl || "https://via.placeholder.com/600x200"}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center border-4"
                    style={{
                      background: "linear-gradient(to bottom right, #FF5A5F, #FF7F50)",
                      borderColor: bgPage,
                    }}
                  >
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                </div>

                <input
                  type="text"
                  value={coverPhotoUrl}
                  onChange={(e) => setCoverPhotoUrl(e.target.value)}
                  placeholder="Cover Photo URL"
                  className="w-full rounded-xl px-4 py-3"
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Profile Photo */}
            <div className="rounded-3xl p-6 shadow-xl" style={{ backgroundColor: bgCard }}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Camera className="w-5 h-5" style={{ color: primary }} /> Profile Photo
              </h2>

              <div className="space-y-3">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <img
                    src={photoUrl || "https://via.placeholder.com/150"}
                    className="w-full h-full rounded-2xl object-cover border"
                    style={{ borderColor: muted }}
                  />
                  <div
                    className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center border-4"
                    style={{
                      background: "linear-gradient(to bottom right, #FF5A5F, #FF7F50)",
                      borderColor: bgPage,
                    }}
                  >
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                </div>

                <input
                  type="text"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  placeholder="Photo URL"
                  className="w-full rounded-xl px-4 py-3"
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Basic Info */}
            <div className="rounded-3xl p-6 shadow-xl" style={{ backgroundColor: bgCard }}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <User className="w-5 h-5" style={{ color: primary }} /> Basic Info
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {/* First Name */}
                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: muted }}>
                    First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="w-full rounded-xl px-4 py-3"
                    style={inputStyle}
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: muted }}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="w-full rounded-xl px-4 py-3"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-3">
                {/* Age */}
                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: muted }}>
                    Age
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full rounded-xl px-4 py-3"
                    style={inputStyle}
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="text-sm font-medium mb-2 block" style={{ color: muted }}>
                    Gender
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full rounded-xl px-4 py-3"
                    style={inputStyle}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="rounded-3xl p-6 shadow-xl" style={{ backgroundColor: bgCard }}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" style={{ color: primary }} /> About You
              </h2>

              <textarea
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                rows={4}
                className="w-full rounded-xl px-4 py-3 resize-none"
                style={inputStyle}
              />

              <p className="text-xs mt-2" style={{ color: muted }}>
                {about.length} characters
              </p>
            </div>

            {/* Skills */}
            <div className="rounded-3xl p-6 shadow-xl" style={{ backgroundColor: bgCard }}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Star className="w-5 h-5" style={{ color: primary }} /> Skills & Interests
              </h2>

              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="Photography, Hiking, Coding..."
                className="w-full rounded-xl px-4 py-3"
                style={inputStyle}
              />

              <p className="text-xs mt-2" style={{ color: muted }}>
                Separate with commas
              </p>
            </div>

            {/* Error */}
            {error && (
              <div
                className="rounded-xl p-4 border"
                style={{
                  backgroundColor: "#ffdddd",
                  borderColor: primary,
                  color: primary,
                }}
              >
                {error}
              </div>
            )}

            {/* Save Button */}
            <button
              onClick={saveProfile}
              className="w-full py-4 rounded-2xl font-bold transition-transform hover:scale-[1.02]"
              style={{
                background: "linear-gradient(to right, #FF5A5F, #FF7F50)",
                color: "white",
              }}
            >
              Save Profile
            </button>
          </div>
        </div>

        {/* Success Toast */}
       {showToast && (
          <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top duration-300">
            <div className="px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3" style={{ backgroundColor: "var(--success)", color: "white" }}>
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <span className="font-semibold">Profile saved successfully!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditProfile;
