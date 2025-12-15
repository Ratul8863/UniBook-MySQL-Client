import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDbUser } from "../../../hooks/useDbuser";


export default function UserProfile() {
  const { dbUser, dbLoading } = useDbUser();

  /* ---------------- STATE ---------------- */
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [imgurl, setImgurl] = useState("");
  const [coverurl, setCoverurl] = useState("");
  const [role, setRole] = useState("");
  const [batch, setBatch] = useState("");
  const [department, setDepartment] = useState("");
  const [facebook, setFacebook] = useState("");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");

  /* ---------------- PREFILL ---------------- */
  useEffect(() => {
    if (!dbUser) return;

    setName(dbUser.name || "");
    setBio(dbUser.bio || "");
    setImgurl(dbUser.imgurl || "");
    setCoverurl(dbUser.coverurl || "");
    setRole(dbUser.role || "");
    setBatch(dbUser.batch || "");
    setDepartment(dbUser.department || "");
    setFacebook(dbUser.facebook || "");
    setGithub(dbUser.github || "");
    setLinkedin(dbUser.linkedin || "");
  }, [dbUser]);

  /* ---------------- IMAGE UPLOAD ---------------- */
  const uploadImage = async (file, setter) => {
    if (!file) return;

    const fd = new FormData();
    fd.append("image", file);

    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGE_UPLOAD_API_KEY}`,
      fd
    );

    setter(res.data.data.display_url);
  };

  /* ---------------- SAVE ---------------- */
  const handleSave = async () => {
    try {
      await axios.put("http://localhost:5000/update-profile", {
        id: dbUser.id,
        name,
        bio,
        imgurl,
        coverurl,
        role,
        batch,
        department,
        facebook,
        github,
        linkedin,
      });

      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  /* ---------------- LOADING ---------------- */
  if (dbLoading || !dbUser) {
    return <div className="text-white p-10">Loading...</div>;
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-[#0D132D] text-white p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>

        <div className="bg-[#151B38] rounded-xl p-6 space-y-6">

          {/* COVER */}
          <div>
            <label className="text-sm text-gray-300">Cover Photo</label>
            {coverurl && (
              <img
                src={coverurl}
                className="h-40 w-full object-cover rounded mt-2"
              />
            )}
            <input
              type="file"
              className="mt-2"
              onChange={(e) =>
                uploadImage(e.target.files[0], setCoverurl)
              }
            />
          </div>

          {/* PROFILE PHOTO */}
          <div className="flex gap-4 items-center">
            <img
              src={imgurl}
              className="w-20 h-20 rounded-full object-cover border border-gray-600"
            />
            <input
              type="file"
              onChange={(e) =>
                uploadImage(e.target.files[0], setImgurl)
              }
            />
          </div>

          {/* NAME */}
          <div>
            <label className="text-sm text-gray-300">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#1C2344] p-2 rounded mt-1"
            />
          </div>

          {/* BIO */}
          <div>
            <label className="text-sm text-gray-300">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full bg-[#1C2344] p-2 rounded mt-1"
            />
          </div>

          {/* BATCH */}
          <div>
            <label className="text-sm text-gray-300">Batch</label>
            <input
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
              className="w-full bg-[#1C2344] p-2 rounded"
            />
          </div>

          {/* DEPARTMENT */}
          <div>
            <label className="text-sm text-gray-300">Department</label>
            <input
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-[#1C2344] p-2 rounded"
            />
          </div>

          {/* ROLE */}
          <div>
            <label className="text-sm text-gray-300">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-[#1C2344] p-2 rounded mt-1"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
              <option value="alumni">Alumni</option>
            </select>
          </div>

          {/* SOCIAL */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Social Links</h2>
            <input
              value={facebook}
              onChange={(e) => setFacebook(e.target.value)}
              className="w-full bg-[#1C2344] p-2 rounded mb-2"
              placeholder="Facebook URL"
            />
            <input
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              className="w-full bg-[#1C2344] p-2 rounded mb-2"
              placeholder="GitHub URL"
            />
            <input
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className="w-full bg-[#1C2344] p-2 rounded"
              placeholder="LinkedIn URL"
            />
          </div>

          {/* SAVE */}
          <button
            onClick={handleSave}
            className="w-full bg-blue-500 py-2 rounded font-semibold hover:bg-blue-600"
          >
            Save Changes
          </button>

        </div>
      </div>
    </div>
  );
}
