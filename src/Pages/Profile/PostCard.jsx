import { Bell, Send } from "lucide-react";

const PostCard = ({ post }) => {
  return (
    <div
      className={`p-5 rounded-xl shadow-md mb-4 transition duration-300 ${
        post.isNotice
          ? "bg-indigo-50 border-l-4 border-indigo-600"
          : "bg-white"
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center space-x-3">
          {!post.isNotice && (
            <img
              className="w-10 h-10 rounded-full object-cover"
              src={post.photoURL}
              alt=""
            />
          )}

          <div>
            <p className="font-semibold text-gray-800">{post.fullName}</p>
            <p className="text-xs text-gray-500">
              {new Date(post.created_at).toLocaleString()}
            </p>
          </div>
        </div>

        {post.isNotice && (
          <div className="bg-indigo-200 text-indigo-800 text-xs font-medium px-3 py-1 rounded-full flex items-center">
            <Bell className="h-3 w-3 mr-1" /> Official
          </div>
        )}
      </div>

      <div
        className={`text-base leading-relaxed ${
          post.isNotice ? "text-indigo-900 font-medium" : "text-gray-700"
        }`}
      >
        <p className="mb-3">{post.content}</p>

        {!post.isNotice && post.image && (
          <div className="w-full h-40 bg-gray-100 rounded-lg mb-3 overflow-hidden">
            <img src={post.image} className="object-cover w-full h-full" alt="" />
          </div>
        )}
      </div>

      {!post.isNotice && (
        <div className="flex items-center space-x-4 border-t border-gray-100 pt-3 mt-3 text-sm">
          <button className="text-gray-500 hover:text-blue-600">
            👍 {post.likes}
          </button>
          <button className="text-gray-500 hover:text-blue-600">
            💬 {post.comments}
          </button>
          <button className="flex items-center text-gray-500 hover:text-blue-600">
            <Send className="h-4 w-4 mr-1" />
            Share
          </button>
        </div>
      )}
    </div>
  );
};

export default PostCard;
