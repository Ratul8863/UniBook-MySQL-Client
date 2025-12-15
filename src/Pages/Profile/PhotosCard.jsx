import { Image } from "lucide-react";

const PhotosCard = ({ photos }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-6">
      <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center">
        <Image className="h-5 w-5 mr-2 text-indigo-500" /> Photos
      </h2>

      <div className="text-sm text-gray-500 mb-4">Recent uploads</div>

      <div className="grid grid-cols-3 gap-2">
        {photos?.slice(0, 6).map((url, index) => (
          <img
            key={index}
            className="w-full h-24 object-cover rounded-lg aspect-square"
            src={url}
            alt=""
          />
        ))}
      </div>
    </div>
  );
};

export default PhotosCard;
