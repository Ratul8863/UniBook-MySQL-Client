import React, { useEffect, useState } from "react";
import axios from "axios";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { Link } from "react-router-dom";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [dbUser, setDbUser] = useState(null);

  const [openLikesModal, setOpenLikesModal] = useState(false);
  const [likesList, setLikesList] = useState([]);

  const [commentText, setCommentText] = useState("");
  const [activePostId, setActivePostId] = useState(null);

  const { user } = useAuth();

  // ================================
  // FETCH DB USER
  // ================================
  useEffect(() => {
    if (!user?.email) return;

    axios.get(`http://localhost:5000/get-user/${user.email}`).then((res) => {
      setDbUser(res.data.user);
    });
  }, [user]);

  // ================================
  // LOAD POSTS
  // ================================
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/get-posts");
        if (res.data.success) {
          setPosts(res.data.posts);
        }
      } catch (err) {
        console.error("Error fetching posts:", err);
      }
    };
    fetchPosts();
  }, []);

  // ================================
  // CREATE POST
  // ================================
  const handleCreatePost = async () => {
    if (!content.trim()) return;
    if (!user) return alert("Please login first.");

    try {
      await axios.post("http://localhost:5000/create-post", {
        user_id: user.uid,
        email: user.email,
        content,
        image: photoURL,
      });

      setPosts((prev) => [
        {
          id: Date.now(),
          user_id: user.uid,
          email: user.email,
          image: photoURL,
          fullName: dbUser.fullName,
          photoURL: dbUser.photoURL,
          content,
          likes: 0,
          comments: 0,
          liked_by_me: false,
        },
        ...prev,
      ]);

      setContent("");
      setPhotoURL("");
    } catch (err) {
      console.error(err);
      alert("Error creating post");
    }
  };

  // ================================
  // UPLOAD IMAGE
  // ================================
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    const fd = new FormData();
    fd.append("image", file);

    const res = await axios.post(
      `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGE_UPLOAD_API_KEY}`,
      fd
    );

    setPhotoURL(res.data.data.display_url);
  };

  // ================================
  // LIKE / UNLIKE
  // ================================
  const handleLike = async (post_id) => {
    await axios.post("http://localhost:5000/like-post", {
      user_id: dbUser.id,
      post_id,
    });

    setPosts((prev) =>
      prev.map((post) =>
        post.id === post_id
          ? {
              ...post,
              likes: post.liked_by_me ? post.likes - 1 : post.likes + 1,
              liked_by_me: !post.liked_by_me,
            }
          : post
      )
    );
  };

  // ================================
  // OPEN LIKES MODAL
  // ================================
  const openLikes = async (post_id) => {
    const res = await axios.get(`http://localhost:5000/post-likes/${post_id}`);
    setLikesList(res.data.users);
    setOpenLikesModal(true);
  };

  // ================================
  // ADD COMMENT
  // ================================
  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    await axios.post("http://localhost:5000/add-comment", {
      post_id: activePostId,
      user_id: dbUser.id,
      comment: commentText,
    });

    setPosts((prev) =>
      prev.map((post) =>
        post.id === activePostId
          ? { ...post, comments: post.comments + 1 }
          : post
      )
    );

    setCommentText("");
    setActivePostId(null);
  };

  if (!dbUser) return <div className="text-white p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0D1128] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-12 gap-6">

        {/* LEFT BAR */}
        <aside className="col-span-3">
          <div className="p-4 rounded-xl bg-[#151B38] flex items-center gap-3">
            <img src={dbUser.imgurl} className="w-12 h-12 rounded-full border border-blue-500" />
            <div>
              <div className="text-sm font-semibold">{dbUser.fullName}</div>
              <div className="text-xs text-gray-400">{dbUser.role}</div>
            </div>
          </div>
        </aside>

        {/* MAIN FEED */}
        <main className="col-span-6 space-y-4">

          {/* CREATE POST */}
          <div className="p-4 rounded-xl bg-[#151B38] flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <img src={dbUser.imgurl} className="w-10 h-10 rounded-full" />
              <input
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="bg-[#0D1128] text-gray-200 w-full p-2 rounded outline-none"
                placeholder="What's on your mind?"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <input type="file" onChange={handleImageUpload} className="text-sm text-gray-200" />
              <button
                onClick={handleCreatePost}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-1 rounded transition-all"
              >
                Post
              </button>
            </div>
          </div>

          {/* POSTS */}
          {posts.map((p) => (
            <article key={p.id} className="bg-[#1C2344] p-4 rounded-xl shadow hover:shadow-lg transition-all">
              <div className="flex items-center gap-3">
                <Link to={`/profile/${p.user_id}`}>
                  <img src={dbUser.imgurl} className="w-10 h-10 rounded-full border border-blue-500" />
                </Link>
                <Link to={`/profile/${p.user_id}`}>
                  <div className="text-sm font-semibold">{p.fullName}</div>
                </Link>
              </div>

              <p className="mt-2 text-gray-200">{p.content}</p>

              {p.image && <img src={p.image} className="mt-2 rounded-lg hover:scale-105 transition-all" />}

              {/* ACTIONS */}
              <div className="mt-3 flex gap-4 text-gray-400 text-sm">
                <button onClick={() => handleLike(p.id)} className={`flex items-center gap-1 ${p.liked_by_me ? "text-red-400" : "hover:text-red-400"}`}>
                  <Heart className="w-4 h-4" /> {p.liked_by_me ? "Unlike" : "Like"} ({p.likes})
                </button>

                <button
                  onClick={() => setActivePostId(p.id)}
                  className="flex items-center gap-1 hover:text-blue-400"
                >
                  <MessageCircle className="w-4 h-4" /> Comment ({p.comments})
                </button>

                <button
                  onClick={() => navigator.clipboard.writeText(`${window.location.origin}/post/${p.id}`)}
                  className="flex items-center gap-1 hover:text-green-400"
                >
                  <Share2 className="w-4 h-4" /> Share
                </button>

                <button onClick={() => openLikes(p.id)} className="flex items-center gap-1 hover:text-yellow-400">
                  See Likes
                </button>
              </div>

              {/* COMMENT BOX */}
              {activePostId === p.id && (
                <div className="mt-3 flex gap-2">
                  <input
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="w-full p-2 rounded text-black"
                    placeholder="Write a comment..."
                  />
                  <button onClick={handleAddComment} className="bg-blue-600 hover:bg-blue-700 px-3 rounded transition-all">
                    Submit
                  </button>
                </div>
              )}
            </article>
          ))}
        </main>

        {/* RIGHT BAR */}
        <aside className="col-span-3">
          <div className="p-4 rounded-xl bg-[#151B38] text-white text-center">
            Trending content coming soon...
          </div>
        </aside>
      </div>

      {/* LIKES MODAL */}
      {openLikesModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-[#151B38] p-6 rounded-xl w-80 text-white">
            <h2 className="text-lg font-bold mb-3">Liked by</h2>
            {likesList.map((u, i) => (
              <div key={i} className="flex items-center gap-2 mb-2">
                <img src={u.photoURL} className="w-6 h-6 rounded-full" />
                <span>{u.fullName}</span>
              </div>
            ))}
            <button
              onClick={() => setOpenLikesModal(false)}
              className="mt-4 w-full bg-red-500 hover:bg-red-600 py-1 rounded transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
