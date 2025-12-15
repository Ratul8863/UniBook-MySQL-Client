// src/components/Profile/ProfileHeader.jsx
import React from "react";
import { MessageSquare, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

const ProfileHeader = ({ profile, isOwner }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div
        className="h-40 md:h-60 bg-gray-200"
        style={{
          backgroundImage: `url(${profile.bannerImage || "https://placehold.co/1200x300/A0B2F2/ffffff?text=UniBook+Campus+View"})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="p-4 md:p-8 relative pt-0 md:pt-0">
        <img
          className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg -mt-12 md:-mt-16 object-cover"
          src={profile.photoURL || "https://placehold.co/100x100/A0B2F2/ffffff?text=AC"} 
          alt=""
        />

        <div className="mt-4 flex justify-between items-end flex-wrap">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-800">
              {profile.fullName || profile.name}
            </h1>
            <p className="text-lg text-indigo-600 font-medium">
              {profile.major || profile.role}
            </p>
          </div>

          <div className="mt-3 flex space-x-3">
            {isOwner ? (
              <Link to={"/Settings"}>
                <button className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-5 rounded-full transition duration-150 shadow-md">
                  <span>Edit Profile</span>
                </button>
              </Link>
            ) : (
              <>
                <button className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-5 rounded-full transition duration-150 shadow-md">
                  <MessageSquare className="h-4 w-4" />
                  <span>Message</span>
                </button>
                <button className="flex items-center space-x-2 border border-indigo-500 text-indigo-600 font-semibold py-2 px-5 rounded-full hover:bg-indigo-50 transition duration-150">
                  <UserPlus className="h-4 w-4" />
                  <span>Add Friend</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
