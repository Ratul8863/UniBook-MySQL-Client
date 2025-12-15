import { Users } from "lucide-react";

const GroupsCard = ({ groups }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center">
        <Users className="h-5 w-5 mr-2 text-indigo-500" /> Groups
      </h2>

      <div className="space-y-3">
        {groups?.map((group) => (
          <div
            key={group.id}
            className="flex items-center hover:bg-gray-50 p-2 rounded-lg transition duration-100 cursor-pointer"
          >
            <div className="flex -space-x-2 overflow-hidden mr-4">
              {group.images?.map((img, index) => (
                <img
                  key={index}
                  className="inline-block h-6 w-6 rounded-full ring-2 ring-white"
                  src={img}
                  alt=""
                />
              ))}
            </div>

            <p className="text-sm font-medium text-gray-800 flex-grow">{group.name}</p>

            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
              {group.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroupsCard;
