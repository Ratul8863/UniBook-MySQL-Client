import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { MessageSquare, UserPlus, Users, Image, Bell, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useDbUser } from "../../hooks/useDbuser";

/* =======================
   UI COMPONENTS
======================= */

const ProfileHeader = ({ profile, isOwner }) => (
  <div className="bg-[#1c1f3b] rounded-xl shadow-xl overflow-hidden border border-blue-700/20">
    <div
      className="h-40 md:h-60 bg-gray-200"
      style={{
        backgroundImage: `url(${
          profile.coverurl ||
          "https://placehold.co/1200x300/A0B2F2/ffffff?text=UniBook"
        })`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />

    <div className="p-6 pt-0 relative">
      <img
        className="w-28 h-28 rounded-full border-4 border-blue-600 shadow-lg -mt-14 object-cover"
        src={profile.imgurl || "https://placehold.co/120x120"}
        alt={profile.name}
      />

      <div className="mt-4 flex justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">{profile.name}</h1>
          <p className="text-lime-400 capitalize font-medium">{profile.role}</p>
        </div>

        {isOwner && (
          <Link to="/settings">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition-all">
              Edit Profile
            </button>
          </Link>
        )}
      </div>
    </div>
  </div>
);

const IntroCard = ({ profile }) => (
  <div className="bg-[#1c1f3b] p-6 rounded-xl shadow-xl border border-blue-700/20 hover:shadow-2xl transition-all">
    <h2 className="text-xl font-bold mb-4 text-white">Intro</h2>
    <p className="italic text-gray-300 mb-3">{profile.bio || "No bio added yet."}</p>
    <p className="text-white"><strong>Batch:</strong> {profile.batch || "—"}</p>
    <p className="text-white"><strong>Department:</strong> {profile.department || "—"}</p>
  </div>
);

const PhotosCard = ({ photos = [] }) => (
  <div className="bg-[#1c1f3b] p-6 rounded-xl shadow-xl border border-blue-700/20 hover:shadow-2xl transition-all">
    <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
      <Image size={18} /> Photos
    </h2>

    {photos.length === 0 ? (
      <p className="text-gray-400 text-sm">No photos uploaded.</p>
    ) : (
      <div className="grid grid-cols-3 gap-2">
        {photos.slice(0, 6).map((p, i) => (
          <img
            key={i}
            src={p}
            className="h-24 w-full object-cover rounded-lg hover:scale-105 transition-all"
          />
        ))}
      </div>
    )}
  </div>
);

const PostCard = ({ post, profile, isOwner, onDelete }) => (
  <div className="bg-[#1c1f3b] p-5 rounded-xl shadow-xl border border-blue-700/20 hover:shadow-2xl transition-all relative">
    {/* 3 DOT MENU */}
    {isOwner && (
      <div className="absolute top-3 right-3">
        <details className="relative">
          <summary className="cursor-pointer text-xl select-none text-white">⋮</summary>
          <div className="absolute right-0 mt-2 bg-[#151B38] border border-blue-600 rounded shadow w-28">
            <button
              onClick={() => onDelete(post.id)}
              className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-red-600 hover:text-white"
            >
              Delete
            </button>
          </div>
        </details>
      </div>
    )}

    <div className="flex items-center gap-3 mb-3">
      <img
        src={profile.imgurl}
        className="w-10 h-10 rounded-full object-cover border border-blue-500"
      />
      <div>
        <p className="font-semibold text-white">{profile.name}</p>
        <p className="text-xs text-gray-400">{new Date(post.created_at).toLocaleString()}</p>
      </div>
    </div>

    <p className="text-gray-200 mb-3">{post.content}</p>

    {post.image && (
      <img
        src={post.image}
        className="rounded-lg mb-3 max-h-64 object-cover w-full hover:scale-105 transition-all"
      />
    )}

    <div className="flex gap-5 text-sm text-gray-400">
      <button className="hover:text-blue-400">👍</button>
      <button className="hover:text-blue-400">💬</button>
      <button className="flex items-center gap-1 hover:text-blue-400">
        <Send size={14} /> Share
      </button>
    </div>
  </div>
);

/* =======================
   MAIN PROFILE PAGE
======================= */

export default function Profile() {
  const { dbUser, dbLoading } = useDbUser();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:5000/profile/${dbUser.email}`);
      if (res.data.success) {
        setProfile(res.data.profile);
        setPosts(res.data.profile.posts || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [dbUser]);

  useEffect(() => {
    if (!dbLoading && dbUser) loadProfile();
  }, [dbLoading, dbUser, loadProfile]);

  const handleDeletePost = async (postId) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      const res = await axios.delete(`http://localhost:5000/delete-post/${postId}`, { data: { email: dbUser.email } });
      if (res.data.success) setPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch (err) {
      alert("Failed to delete post");
    }
  };

  if (dbLoading || loading) return <div className="mt-20 text-center text-white">Loading...</div>;
  if (!profile) return <div className="mt-20 text-center text-white">Profile not found</div>;

  const isOwner = dbUser.email === profile.email;

  return (
    <div className="min-h-screen bg-[#0D1128] text-white py-20">
      <main className="max-w-7xl mx-auto px-4 space-y-8">
        <ProfileHeader profile={profile} isOwner={isOwner} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <aside className="space-y-6">
            <IntroCard profile={profile} />
            <PhotosCard photos={profile.photos} />
          </aside>

          <section className="lg:col-span-2 space-y-6">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                profile={profile}
                isOwner={isOwner}
                onDelete={handleDeletePost}
              />
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
