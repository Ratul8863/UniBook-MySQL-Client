const IntroCard = ({ profile }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Intro</h2>

      <div className="space-y-3 text-gray-600">
        <p className="font-semibold text-gray-800">Bio</p>
        <p className="ml-2 text-sm italic">{profile.status || profile.bio || "—"}</p>

        <div className="text-sm space-y-1 mt-2">
          <p><span className="font-semibold">Batch:</span> {profile.batch || "—"}</p>
          <p><span className="font-semibold">Faculty:</span> {profile.faculty || "—"}</p>
          <p><span className="font-semibold">Department:</span> {profile.department || "—"}</p>
        </div>
      </div>
    </div>
  );
};

export default IntroCard;
